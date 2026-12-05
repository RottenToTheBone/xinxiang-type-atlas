(function () {
  'use strict';

  const pageSize = 4;
  const scale = ['很不符合', '较不符合', '居中', '较符合', '很符合'];
  const dimensions = [
    {axis:'EI', title:'精力方向', hint:'交流与独处'},
    {axis:'SN', title:'获取信息', hint:'细节与可能'},
    {axis:'TF', title:'判断依据', hint:'原则与价值'},
    {axis:'JP', title:'行动安排', hint:'计划与开放'}
  ];
  const editions = {
    'big-five': {
      items:window.BigFive.items, scale:window.BigFive.scale, title:'大五人格版', kind:'big-five', storageKey:'type-atlas.big-five.zh.v1',
      tag:'特质测评', duration:'约 15–20 分钟',
      blurb:'用中文版 IPIP-NEO-120 了解五项人格特质。每项可展开看六个侧面，理解同一特质在你身上的不同表现。'
    },
    'mbti-full': {
      ...window.GeneralAssessment.mbtiFull, title:'MBTI 版', kind:'general', storageKey:'type-atlas.mbti.full.v1',
      tag:'原创四维', duration:'约 9–14 分钟',
      blurb:'从 80 个日常情境看四组偏好。每项观察用四道题交叉对照，查看四字母组合和具体分差。',
      extraReport:answers => window.GeneralAssessment.report('mbti-full', answers)
    },
    'general-full': {
      ...window.GeneralAssessment.full, title:'旧版四维完整版', kind:'general', archived:true, storageKey:'type-atlas.general.full.v1',
      tag:'全面解读', duration:'约 10–15 分钟',
      blurb:'看清四维偏好和 20 项子特征，了解面对反馈时的反应，并对照相似情境里的选择。',
      extraReport:answers => window.GeneralAssessment.report('full', answers),
      scoreNote:'另有 8 道自我调节题和 4 道作答对照题，独立于四维计分。'
    },
    'general-short': {
      ...window.GeneralAssessment.short, title:'MBTI 精简版', kind:'general', storageKey:'type-atlas.general.short.v1',
      tag:'快速自测', duration:'约 4–7 分钟',
      blurb:'用 40 道原创情境题快速了解四字母组合。每项观察各有两道题，适合先看自己的偏好轮廓。',
      extraReport:answers => window.GeneralAssessment.report('short', answers)
    },
    'creator-studio': {
      ...window.CreatorStudio, title:'主播版', kind:'stream', storageKey:'type-atlas.creator.studio.v2',
      tag:'独立主播', duration:'约 8–12 分钟',
      blurb:'一个人开播时，你怎样接公屏、稳住节奏、选下期内容？结合自己的兴趣、经验和观众反馈，挑一个方向试播。',
      extraReport:window.CreatorStudio.report, scoreNote:'16 道现场取舍题和 8 道内容方向题单独用于试播建议。'
    },
    creator: {
      ...window.CreatorAssessment, title:'旧版主播专属版', kind:'stream', archived:true, storageKey:'type-atlas.creator.v1',
      tag:'行业定制', duration:'约 6–10 分钟',
      blurb:'从控场、公屏互动、选品话术和压力应对出发，探索主播风格和试播方向。',
      extraReport:window.CreatorAssessment.report, scoreNote:'最后 16 道现场取舍单独生成直播建议，不参与四维计分。'
    },
    full: {
      title:'旧版主播完整版', kind:'stream', archived:true, storageKey:'type-atlas.stream.full.v1',
      items:[...window.STREAM_CORE, ...window.STREAM_CASES], core:window.STREAM_CORE, extraReport:casesReport,
      scoreNote:'最后 12 道现场取舍单独生成直播复盘建议，不参与四维计分。'
    },
    short: {
      title:'旧版主播精简版', kind:'stream', archived:true, storageKey:'type-atlas.stream.short.v1', items:window.STREAM_CORE.slice(0, 40)
    },
    legacy: {title:'原版日常自测', kind:'general', archived:true, storageKey:'type-atlas.zh.v1', items:window.TYPE_ITEMS}
  };
  const publicKeys = Object.keys(editions).filter(key => !editions[key].archived);
  const retiredStorageKey = 'type-atlas.creator.partner.v2';
  const successors = {'general-full':'big-five', creator:'creator-studio', full:'creator-studio', short:'creator-studio'};
  const main = document.getElementById('main');
  const layer = document.getElementById('layer');
  const dialog = document.getElementById('dialog');
  const unreadable = new Set();
  const unsaved = new Set();
  const uncleared = new Set();
  let dialogTrigger = null;
  const states = Object.fromEntries(Object.entries(editions).map(([key, value]) => [key, readState(value)]));
  let active = 'big-five';
  let selectedKey = publicKeys.find(key => !states[key].finished && Object.keys(states[key].answers).length)
    || publicKeys.find(key => states[key].finished) || publicKeys[0];
  let screen = 'home';
  let renderedHash = location.hash;
  let dialogClosing = false;
  let pendingSharedView = false;
  let lastAtlasCard = null;
  let coverPaused = false;
  try { coverPaused = sessionStorage.getItem('type-atlas.cover-paused') === '1'; } catch { /* The control also works without storage. */ }

  const edition = () => editions[active];
  const state = () => states[active];
  const pageCount = () => Math.ceil(edition().items.length / pageSize);
  const answered = key => Object.keys(states[key].answers).length;
  const empty = () => ({answers:{}, page:0, finished:false});

  function validAnswer(item, value) {
    return Number.isInteger(value) && (item.options ? value >= 0 && value < item.options.length : Math.abs(value) <= 2);
  }
  function readState(version, current) {
    const next = {answers:{}, page:0, finished:false};
    const key = version.storageKey;
    if (current && (unsaved.has(key) || uncleared.has(key))) return current;
    let raw;
    try { raw = localStorage.getItem(key); unreadable.delete(key); }
    catch { unreadable.add(key); return current || next; }
    try {
      const saved = JSON.parse(raw || 'null');
      if (!saved || !saved.answers || typeof saved.answers !== 'object') return next;
      version.items.forEach(item => {
        const value = saved.answers[item.id];
        if (validAnswer(item, value)) next.answers[item.id] = value;
      });
      if (version === editions['creator-studio'] && Object.keys(next.answers).length) {
        next.soloRevision = 1;
        next.carriedAnswers = saved.soloRevision !== 1 || saved.carriedAnswers === true;
      }
      const missing = version.items.findIndex(item => next.answers[item.id] === undefined);
      const lastPage = Math.floor((missing < 0 ? version.items.length - 1 : missing) / pageSize);
      next.page = Number.isInteger(saved.page) ? Math.max(0, Math.min(lastPage, saved.page)) : 0;
      // Earlier versions cleared this flag when an answer was edited after completion.
      next.finished = missing < 0;
    } catch { return next; }
    return next;
  }
  function save() {
    const key = edition().storageKey;
    if (active === 'creator-studio') state().soloRevision = 1;
    try {
      // Recover after a read restriction lifts without overwriting a previously unseen record.
      if (unreadable.has(key) && localStorage.getItem(key) !== null) {
        unsaved.add(key);
      } else {
        unreadable.delete(key);
        localStorage.setItem(key, JSON.stringify(state()));
        unsaved.delete(key);
        uncleared.delete(key);
      }
    } catch { unsaved.add(key); }
    updateStorage();
  }
  function updateStorage() {
    const warning = document.getElementById('storage-warning');
    const messages = [];
    if (unreadable.size) messages.push('部分本机记录未能读取。');
    else if (unsaved.size) messages.push('浏览器暂时无法保存最新进度。');
    if (unreadable.size || unsaved.size) messages.push('你仍可在这个页面答题、查看报告。部分进度只保留到页面刷新或关闭前。');
    if (uncleared.size) messages.push('上次清除后，浏览器里可能仍有旧记录。可在页底重试“清除本机记录”，或在浏览器设置中清理本站数据。');
    const message = messages.join('');
    if (warning.textContent !== message) warning.textContent = message;
    warning.hidden = !message;
    const status = document.getElementById('save-status');
    if (status) {
      const key = edition().storageKey;
      status.hidden = !answered(active) || unreadable.has(key) || unsaved.has(key);
    }
    let hasHistory = unreadable.size || uncleared.size || Object.keys(editions).some(answered);
    if (!hasHistory) {
      try { hasHistory = localStorage.getItem(retiredStorageKey) !== null; } catch { /* State reads already report restricted storage. */ }
    }
    document.querySelector('footer [data-action="clear"]').hidden = !hasHistory;
  }
  function go(where) {
    if (history.state?.atlasDialog) {
      history.replaceState(null, '', '#' + where);
      render(true);
    } else if (location.hash === '#' + where) render(true);
    else location.hash = where;
  }
  function changeGroup(page, previous = false) {
    if (!Number.isInteger(page) || page < 0 || page >= pageCount() || page === state().page) return;
    if (previous && history.state?.atlasFrom === page) { history.back(); return; }
    const prior = state().page;
    state().page = page;
    save();
    const method = previous ? 'replaceState' : 'pushState';
    history[method]({atlasEdition:active, atlasPage:page, atlasFrom:previous ? null : prior}, '');
    render(true);
  }
  function entry(key) {
    const info = editions[key];
    const count = answered(key);
    const progress = states[key].finished ? '已完成' : count ? `已答 ${count} 题` : '';
    return `<label class="edition-option">
      <input type="radio" name="edition" value="${key}" ${key === selectedKey ? 'checked' : ''} aria-labelledby="name-${key}" aria-describedby="meta-${key} copy-${key}">
      <span class="version-link ${key}">
        <span class="version-head"><span class="edition-mark" aria-hidden="true"><i></i><i></i><i></i></span><strong id="name-${key}">${info.title}</strong><span class="edition-tag">${info.tag}</span><span class="edition-tick" aria-hidden="true"></span></span>
        <span class="version-meta" id="meta-${key}"><b>${info.items.length} 题</b><span>${info.duration}</span>${progress ? `<span class="saved-count">${progress}</span>` : ''}</span>
        <span class="version-copy" id="copy-${key}">${info.blurb}</span>
      </span></label>`;
  }
  function updateEntryAction() {
    const link = document.getElementById('edition-start');
    const done = states[selectedKey].finished;
    link.href = '#' + (done ? 'result/' : 'test/') + selectedKey;
    link.textContent = done ? '查看' + editions[selectedKey].title + '结果' : (answered(selectedKey) ? '继续' : '开始') + editions[selectedKey].title;
    const big = selectedKey === 'big-five';
    const axes = big ? [
      ['N','神经质（情绪敏感性）','感受压力与波动'], ['E','外向性','社交与活力'], ['O','经验开放性','想象与探索'],
      ['A','宜人性','与人相处的方式'], ['C','尽责性','组织与自律']
    ] : dimensions.map(d => [d.axis, d.title, d.hint]);
    document.getElementById('dimensions-title').textContent = big ? '五项人格特质' : '四个偏好维度';
    const libraryLink = document.getElementById('dimension-guide');
    libraryLink.href = big ? '#big-five-atlas' : '#atlas';
    libraryLink.textContent = big ? '浏览大五人格图鉴' : '浏览 16 型人格图鉴';
    const grid = document.getElementById('home-axes');
    grid.classList.toggle('five-axes', big);
    grid.innerHTML = axes.map(([axis, title, hint]) => {
      const code = big ? axis : axis[0] + '<small>/</small>' + axis[1];
      const content = `<div class="axis-top"><span class="axis-code">${code}</span><i aria-hidden="true" class="axis-icon"></i></div><h3>${title}</h3><p>${hint}</p>`;
      return big ? `<a class="axis trait-shortcut" href="#big-five-atlas/${axis}">${content}</a>` : `<article class="axis ${axis.toLowerCase()}">${content}</article>`;
    }).join('');
  }
  function home() {
    const previous = Object.keys(editions).filter(key => editions[key].archived && answered(key)).map(key => {
      const info = editions[key], done = states[key].finished;
      return `<a href="#${done ? 'result' : 'test'}/${key}">${done ? '查看' : '继续'}${info.title}${done ? '结果' : ''}（${answered(key)} / ${info.items.length} 题）</a>`;
    }).join('');
    main.innerHTML = `<div class="studio-home">
      <section class="studio-cover${coverPaused ? ' motion-paused' : ''}" aria-labelledby="studio-title">
        ${window.MaskCover.markup()}
        <div class="cover-title"><h1 id="studio-title">探索你的<span>人格侧面</span></h1>
        <p class="cover-copy">从日常选择，认识自己的特质与偏好。</p><a class="cover-atlas-link" href="#learn">大五人格和 MBTI 怎么选？</a></div>
        <button type="button" class="motion-control" id="cover-motion" data-action="cover-motion" aria-label="暂停封面动效" aria-pressed="${coverPaused}"><i aria-hidden="true"></i><span>${coverPaused ? '继续动效' : '暂停动效'}</span></button>
      </section>
      <section class="version-picker" aria-labelledby="versions-title"><div class="section-heading picker-heading"><h2 id="versions-title">选择测评版本</h2><button class="guide-link" id="version-guide" data-action="guide"><span class="guide-icon" aria-hidden="true">?</span>答题前须知</button></div>
        <div class="edition-grid" role="radiogroup" aria-labelledby="versions-title">${publicKeys.map(entry).join('')}</div>
        <div class="entry-actions"><a class="primary" id="edition-start"></a></div>
        ${previous ? `<div class="legacy-entry"><h3>我的旧版记录</h3>${previous}</div>` : ''}
      </section>
      <section class="dimension-section"><div class="section-heading picker-heading"><h2 id="dimensions-title"></h2><a class="guide-link" id="dimension-guide"></a></div><div class="axis-grid" id="home-axes"></div></section></div>`;
    updateEntryAction();
  }
  function currentItems() {
    return edition().items.slice(state().page * pageSize, (state().page + 1) * pageSize);
  }
  function questionMarkup(item, index) {
    const isCase = Boolean(item.options);
    const labels = isCase ? item.options.map(option => option.label) : (edition().scale || scale);
    const options = labels.map((label, i) => {
      const value = isCase ? i : i - 2;
      const caption = !isCase && label.endsWith('符合') ? `<b><i>${label.slice(0,-2)}</i><wbr><i>符合</i></b>` : label;
      const checked = state().answers[item.id] === value ? ' checked' : '';
      return `<label><input type="radio" name="${item.id}" value="${value}" aria-label="${label}"${checked}><span>${caption}</span></label>`;
    }).join('');
    const number = String(state().page * pageSize + index + 1).padStart(2,'0');
    return `<fieldset class="question" id="q-${item.id}" aria-labelledby="t-${item.id}">
      <div class="q-title"><span aria-hidden="true" class="q-num">${number}</span><div>${isCase && item.topic ? `<p class="case-topic">${item.topic}</p>` : ''}<h2 id="t-${item.id}" class="q-text">${item.text}</h2></div></div>
      <p class="field-error" id="err-${item.id}" hidden>第 ${number} 题还没作答，请选择一项。</p>
      <div class="choices${isCase ? ' case-choices' : ''}">${options}</div></fieldset>`;
  }
  function setQuestionError(field, show) {
    field.classList.toggle('missing', show);
    const hint = field.querySelector('.field-error');
    hint.hidden = !show;
    field.querySelectorAll('input').forEach(input => {
      if (show) {
        input.setAttribute('aria-invalid', 'true');
        input.setAttribute('aria-describedby', hint.id);
      } else {
        input.removeAttribute('aria-invalid');
        input.removeAttribute('aria-describedby');
      }
    });
  }
  function quiz() {
    const items = currentItems();
    const isCase = Boolean(items[0].options);
    let sectionTitle = '四维偏好';
    let instructions = edition().kind === 'stream'
      ? '回想最近几场可以自己做主的直播，按你通常会怎么做来选。遇到陌生场景可以参照相似经历。'
      : '回想近半年可以自己选择的时候，按你通常会怎么做来答。两边差不多时选“居中”。';
    if (items[0].section) {
      sectionTitle = items[0].section;
      instructions = items[0].instruction || instructions;
    } else if (active === 'big-five') {
      sectionTitle = 'IPIP-NEO-120 中文版';
      instructions = '请按现在真实的自己作答。每句话描述你有多准确？';
    } else if (isCase) {
      sectionTitle = '直播现场取舍';
      instructions = '两种做法都可行。选你更可能先试的一种，这组选择会用在直播建议里。';
    } else if (items[0].kind === 'regulation' || items[0].kind === 'consistency') {
      sectionTitle = items[0].topic;
      instructions = items[0].kind === 'regulation' ? '想想最近面对反馈、失误或不确定时的实际反应，选择与你更接近的一项。'
        : '请按这个情境本身作答。即使情境相似，你的做法也可能随条件改变。';
    }
    const page = state().page;
    const reviewing = screen === 'review';
    const reviewNav = reviewing ? `<div class="review-tools"><label>跳到题组 <span class="review-select"><select id="review-group">${Array.from({length:pageCount()}, (_, i) => `<option value="${i}"${i === page ? ' selected' : ''}>第 ${i+1} 组（${i*pageSize+1}–${Math.min((i+1)*pageSize,edition().items.length)} 题）</option>`).join('')}</select></span></label><a href="#result/${active}">返回测评结果</a></div>` : '';
    main.innerHTML = `<section class="work assessment assessment-quiz"><header class="quiz-head">
      <div class="quiz-heading"><p class="rubric">${edition().title} · ${sectionTitle}</p>
      <h1>${reviewing ? '回看第 ' : '第 '}${page + 1} 组${active === 'big-five' ? '自我描述' : '情境'}</h1><p class="lead">${reviewing ? '可以直接修改答案。返回结果即可看到重新计算的报告。' : instructions}</p></div>
      <div class="quiz-progress"><div class="progress-line"><span>共 ${pageCount()} 组</span><span id="count"></span></div>
      <progress id="progress" max="${edition().items.length}" aria-label="已回答题数"></progress></div></header>${reviewNav}
      ${soloRevisionNote()}<p id="save-status" class="save-status" hidden>进度已保存在当前浏览器，可稍后继续。</p>
      <div id="questions">${items.map(questionMarkup).join('')}</div><p role="alert" id="error" class="error"></p>
      <div class="actions page-actions"><button id="prev" class="secondary" data-action="${page ? 'prev' : reviewing ? 'result' : 'home'}">${page ? '上一组' : reviewing ? '返回结果' : '返回首页'}</button><button id="next" data-action="next" class="primary">${page === pageCount()-1 ? '查看测评结果' : '下一组'}</button></div></section>`;
    updateCount();
  }
  function updateCount() {
    document.getElementById('count').textContent = `已答 ${answered(active)} / ${edition().items.length} 题`;
    document.getElementById('progress').value = answered(active);
  }
  function next() {
    const missing = currentItems().filter(item => state().answers[item.id] === undefined);
    if (missing.length) {
      document.getElementById('error').textContent = `本组还有 ${missing.length} 道题未作答。`;
      missing.forEach(item => setQuestionError(document.getElementById('q-'+item.id), true));
      const first = document.getElementById('q-'+missing[0].id);
      first.querySelector('input').focus({preventScroll:true});
      first.scrollIntoView({block:'center'});
      return;
    }
    if (state().page === pageCount() - 1) {
      state().finished = true; save(); go('result/' + active);
    } else {
      changeGroup(state().page + 1);
    }
  }
  function casesReport() {
    const topics = [...new Set(window.STREAM_CASES.map(item => item.topic))];
    const panels = topics.map((topic, index) => {
      const rows = window.STREAM_CASES.filter(item => item.topic === topic).map(item => {
        const choice = item.options[state().answers[item.id]];
        return `<li><h4>${item.text}</h4><p class="chosen"><span>我的选择</span>${choice.label}</p><p class="case-tip"><span>下场可试</span>${choice.tip}</p></li>`;
      }).join('');
      return `<details class="case-panel"${index ? '' : ' open'}><summary><span>${topic}</span><small>3 个场景</small></summary><ul>${rows}</ul></details>`;
    }).join('');
    return `<section class="case-report"><div class="section-heading"><h2>我的直播复盘</h2><p class="lead">根据你在 12 个现场情境里的选择整理。挑一条带到下次开播，观察实际效果。</p></div>${panels}</section>`;
  }
  function reportActions() {
    return `<div class="actions result-actions"><button class="primary" data-action="review">回看我的作答</button><a class="text-btn" href="#home">返回版本选择</a>${edition().archived ? '' : '<button class="text-btn" data-action="restart">重测此版本</button>'}</div>`;
  }
  function soloRevisionNote() {
    return active === 'creator-studio' && state().carriedAnswers
      ? '<p class="score-guide solo-revision">已接续你的旧版作答。部分题目改成了独自开播的场景，已选答案按原计分方向保留，可以回看调整。</p>' : '';
  }
  function result() {
    if (active === 'big-five') {
      main.innerHTML = `<section class="work assessment assessment-report big-five-report">${window.BigFive.report(state().answers)}${reportActions()}</section>`;
      return;
    }
    const core = edition().core || edition().items;
    const {code, dimensions:scores} = window.TypeScoring.score(core, state().answers);
    const perAxis = core.length / 4;
    const general = edition().kind === 'general';
    const poles = edition().poles || (general ? window.TYPE_POLES : window.STREAM_POLES);
    const profiles = edition().profiles || (general ? window.TYPE_PROFILES : window.STREAM_PROFILES);
    const profile = profiles[code];
    const allNeutral = scores.every(s => s.left === 0 && s.right === 0);
    const tied = scores.filter(s => s.pole === 'X');
    const near = scores.filter(s => s.pole !== 'X' && s.near);
    const nearNames = near.map(s => s.axis.split('').join(' / ')).join('、');
    const nearText = near.length ? `${nearNames} 的两端只差 1–2 分，对应字母按本次作答暂定。可以结合两端的做法理解这些选择。` : '';
    let heading, interpretation;
    if (allNeutral) {
      heading = '这次作答尚未指向具体类型';
      interpretation = `${core.length} 道偏好题均选了“居中”，四个维度都没有方向性得分，暂用 X 表示。可以回想最近一次类似的经历，再看哪项回答更贴近当时的你。`;
    } else if (profile && near.length) {
      heading = near.length === 4 ? '四维都很接近，本次组合暂定' : `有 ${near.length} 个维度的两端接近`;
      interpretation = nearText;
    } else if (profile) {
      heading = profile.title; interpretation = profile.description;
    } else {
      heading = tied.length === 4 ? '四个维度均持平' : '有些偏好暂时持平';
      interpretation = `本次作答在 ${tied.map(s => s.axis.split('').join(' / ')).join('、')} 两端得分相同，用 X 标出。可以回想哪些情境下会用到这些维度的不同做法。${nearText}`;
    }
    const example = profile && near.length ? `<details class="result-note close-example"><summary>对照 ${code} 的情境示例</summary><p>${profile.description}</p></details>` : '';
    const cards = scores.map((s, i) => {
      const [a, b] = s.axis;
      const title = s.pole === 'X' ? '两端持平' : (s.near ? '略偏向' : '偏向') + poles[s.pole].label;
      const summary = s.left === 0 && s.right === 0 ? `这组 ${perAxis} 道题均选了“居中”，没有方向性得分。` : s.pole === 'X' ? '本次回答对两端的支持分数相同。' : poles[s.pole].meaning;
      const position = 50 - s.delta / (perAxis * 2) * 48;
      return `<article class="dim-card dim-${s.axis.toLowerCase()}"><header><span class="dim-code" aria-hidden="true">${a}<i>/</i>${b}</span><h3>${dimensions[i].title} · ${title}</h3></header><div class="meter" aria-hidden="true"><i style="left:${position}%"></i></div><div class="ends"><span>${a} ${poles[a].label} ${s.left} 分</span><span>${b} ${poles[b].label} ${s.right} 分</span></div><p>${summary}</p></article>`;
    }).join('');
    const prompt = profile ? profile.prompt : general ? '选一个持平的维度，回想最近两次相关经历。哪些条件影响了你的选择？' : '选一个持平的维度，回想两场直播。换了观众或话题之后，你的做法发生了什么变化？';
    const atlasLink = profile ? `<a class="report-atlas-link" href="#atlas/${code}">查看 ${code} 人格图鉴</a>` : '<a class="report-atlas-link" href="#atlas">浏览 16 型人格图鉴</a>';
    main.innerHTML = `<section class="work assessment assessment-report"><div class="result-top"><p class="rubric">${edition().title} · ${general ? '日常偏好' : '主播偏好'}</p>
      <div class="report-cover"><div><h1>你的测评结果</h1><strong class="result-code" id="type-code" lang="en">${code}</strong></div>
      <div class="report-summary"><h2>${heading}</h2><p class="result-desc">${interpretation}</p>${atlasLink}</div></div>${example}</div>${soloRevisionNote()}
      <div class="section-heading"><h2>四维得分</h2></div>
      <p class="score-guide">每个维度有 ${perAxis} 道题。居中记 0 分，其余选项给一端加 1 或 2 分。两端持平记作 X。分差很小时，一道回答就可能改变字母。</p>
      <div class="result-grid">${cards}</div>
      <div class="reflection"><h3>${general ? '留给你的一个问题' : '下一场直播可以试试'}</h3><p>${prompt}</p></div>
      ${edition().extraReport ? edition().extraReport(state().answers) : ''}
      <details class="score-method"><summary>得分怎么算？</summary><p>${core.length} 道偏好题分成四维，每维 ${perAxis} 题，两端各 ${perAxis/2} 题。从“很不符合”到“很符合”分别记 −2、−1、0、1、2。赞同把分数计入题目所描述的一端，不赞同计入对侧，居中记 0。每维两端差值的绝对值最高 ${perAxis*2} 分。</p><p>得分较高的一端进入本次组合。两端相等记 X，相差 1–2 分提示“两端接近”。这个提示未经统计校准。${edition().scoreNote || ''}</p></details>
      <p class="lead">原创题库用于自我探索，尚未经过信效度及常模验证。${general ? '' : '直播建议适合用一场试播来检验。'}</p>
      ${reportActions()}</section>`;
  }
  function render(moveFocus = false, restorePage = false) {
    closeDialog(false);
    renderedHash = location.hash;
    const previousScreen = screen;
    let [view, key] = location.hash.slice(1).split('/');
    if ((view === 'partner' && key === 'creator-studio') || (key === 'studio-partner' && ['test','review','result'].includes(view))) {
      key = 'creator-studio';
      view = states[key].finished ? 'result' : 'test';
      renderedHash = '#' + view + '/' + key;
      history.replaceState(null, '', renderedHash);
    }
    const library = view === 'atlas' || view === 'big-five-atlas';
    const detailScreen = view === 'big-five-atlas' ? 'trait' : 'type';
    const validCode = view === 'big-five-atlas' ? /^[OCEAN]$/ : /^[EI][SN][TF][JP]$/;
    let type = null;
    if (library) {
      const code = (key || '').toUpperCase();
      if (validCode.test(code)) type = code;
      const canonical = '#' + view + (type ? '/' + type : '');
      if (canonical !== renderedHash) {
        renderedHash = canonical;
        history.replaceState(history.state, '', canonical);
      }
      if (previousScreen !== view && previousScreen !== detailScreen) lastAtlasCard = null;
    }
    let selected = Object.prototype.hasOwnProperty.call(editions, key) ? key : !key && answered('legacy') ? 'legacy' : null;
    if (['test','review','result'].includes(view) && Object.prototype.hasOwnProperty.call(successors, selected) && !answered(selected) && !unreadable.has(editions[selected].storageKey)) {
      selected = successors[selected];
      renderedHash = '#' + view + '/' + selected;
      history.replaceState(null, '', renderedHash);
    }
    const usable = selected && (selected !== 'legacy' || answered('legacy'));
    screen = library ? (type ? detailScreen : view) : view === 'learn' ? 'learn' : 'home';
    if (usable && ['test','review','result'].includes(view)) {
      active = selected;
      if (publicKeys.includes(active)) selectedKey = active;
      const returningToGroup = view === 'test' && history.state?.atlasEdition === active && Number.isInteger(history.state.atlasPage);
      screen = state().finished ? (view === 'review' || returningToGroup ? 'review' : 'result') : 'test';
    }
    if (screen === 'test' || screen === 'review') {
      const entry = history.state;
      const recorded = entry?.atlasEdition === active ? entry.atlasPage : null;
      if (restorePage && Number.isInteger(recorded)) {
        const firstMissing = edition().items.findIndex(i => state().answers[i.id] === undefined);
        const limit = firstMissing < 0 ? pageCount()-1 : Math.floor(firstMissing/pageSize);
        const page = Math.max(0, Math.min(recorded,limit));
        if (page !== state().page) { state().page = page; save(); }
      }
      if (recorded !== state().page) {
        history.replaceState({...entry, atlasEdition:active, atlasPage:state().page, atlasFrom:null}, '');
      }
      quiz();
    } else if (screen === 'result') result();
    else if (view === 'atlas') main.innerHTML = type ? window.TypeGuide.detail(type) : window.TypeGuide.list();
    else if (view === 'big-five-atlas') main.innerHTML = type ? window.TraitGuide.detail(type) : window.TraitGuide.list();
    else if (screen === 'learn') main.innerHTML = window.TraitGuide.article();
    else home();
    const navRoute = library ? view : screen;
    document.querySelectorAll('.site-head nav a').forEach(link => {
      if (link.hash === '#' + navRoute) link.setAttribute('aria-current', type ? 'location' : 'page');
      else link.removeAttribute('aria-current');
    });
    let title = '人格偏好测评';
    if (view === 'atlas') title = type ? type + ' · 人格图鉴' : '16 型人格百科图鉴';
    else if (view === 'big-five-atlas') title = (type ? window.BigFive.domains.find(d => d.id === type).name + ' · ' : '') + '大五人格图鉴';
    else if (screen === 'learn') title = '大五人格与 MBTI 怎么选';
    else if (screen !== 'home') title = (screen === 'result' ? '测评结果' : screen === 'review' ? '回看作答' : '答题') + ' · ' + edition().title;
    document.title = title + ' · 心向图谱';
    updateStorage();
    if (moveFocus) {
      const saved = library && !type && (history.state?.atlasCard || (previousScreen === detailScreen && lastAtlasCard));
      const card = saved && validCode.test(saved.code) && main.querySelector(`a[href="#${view}/${saved.code}"]`);
      (card || main).focus({preventScroll:true});
      window.scrollTo(0, card ? saved.top : 0);
    }
  }
  function openDialog(title, body) {
    if (layer.hidden) dialogTrigger = document.activeElement;
    document.getElementById('dialog-title').textContent = title;
    document.getElementById('dialog-body').innerHTML = body;
    layer.hidden = false;
    document.querySelector('.wrap').inert = true;
    document.body.style.overflow = 'hidden';
    dialog.scrollTop = 0;
    dialog.focus();
  }
  function dismissDialog() {
    if (dialogClosing) return;
    if (history.state?.atlasDialog) {
      dialogClosing = true;
      history.back();
    } else closeDialog();
  }
  function closeDialog(restore = true) {
    dialogClosing = false;
    if (layer.hidden) return;
    layer.hidden = true;
    document.querySelector('.wrap').inert = false;
    document.body.style.overflow = '';
    const trigger = dialogTrigger;
    dialogTrigger = null;
    if (pendingSharedView) {
      pendingSharedView = false;
      if (restore) render();
    }
    if (restore && trigger) {
      const target = trigger.isConnected && !trigger.hidden ? trigger : document.getElementById(trigger.id);
      (target || main).focus({preventScroll:true});
    }
  }
  function guide() {
    const text = ['test','review','result'].includes(screen) && edition().archived
      ? `<h3>${edition().title}</h3><p>你正在查看以前的 ${edition().items.length} 题版本。可以继续作答、查看当时的结果，也可以回看并调整答案。</p>`
      : `<h3>哪套适合我？</h3>${publicKeys.map(key => `<p><strong>${editions[key].title} · ${editions[key].items.length} 题</strong><br>${editions[key].blurb}</p>`).join('')}
        <p>大五人格版采用 IPIP 收录的普通话译本。两套 MBTI 版是本站按四维框架编写的原创自测，主播版也为原创。三套原创题库尚未经过独立信效度验证。</p><p><a href="#learn" data-action="learn">阅读大五人格与 MBTI 科普</a></p>`;
    openDialog('测评说明', text + '<h3>怎么续答？</h3><p>按平时真实的表现作答。各版本分别保存，可在同一设备、同一浏览器续答或回看报告。用时为估计值。</p>');
  }
  function confirmWipe(restart) {
    const message = restart ? `这会清除“${edition().title}”的答案和结果，随后从第 1 题开始。` : '这会清除本浏览器里所有版本的答案、进度和结果。';
    openDialog(restart ? '重测此版本？' : '清除本机记录？', `<p>${message}</p><div class="actions"><button id="confirm-clear" class="primary" data-action="${restart ? 'wipe-restart':'wipe'}">确认清除${restart ? '并开始' : ''}</button><button data-action="close" class="secondary">取消</button></div>`);
  }
  function wipe(restart) {
    const keys = restart ? [active] : Object.keys(editions);
    const storageKeys = keys.map(key => editions[key].storageKey);
    if (!restart) storageKeys.push(retiredStorageKey);
    keys.forEach(key => { states[key] = empty(); });
    for (const storageKey of storageKeys) {
      unsaved.delete(storageKey);
      try {
        localStorage.removeItem(storageKey);
        uncleared.delete(storageKey);
        if (unreadable.has(storageKey)) {
          try { localStorage.getItem(storageKey); unreadable.delete(storageKey); } catch { /* Reading is still restricted. */ }
        }
      } catch { uncleared.add(storageKey); }
    }
    closeDialog(false); go(restart ? 'test/' + active : 'home');
  }
  document.addEventListener('change', event => {
    const input = event.target;
    if (screen === 'home' && input.name === 'edition' && publicKeys.includes(input.value)) {
      selectedKey = input.value;
      updateEntryAction();
      return;
    }
    if (screen === 'review' && input.id === 'review-group') { changeGroup(Number(input.value)); return; }
    if (!['test','review'].includes(screen) || !input.matches('.choices input[type=radio]')) return;
    state().answers[input.name] = Number(input.value);
    save(); updateCount();
    const field = input.closest('fieldset');
    if (field.classList.contains('missing')) setQuestionError(field, false);
    const error = document.getElementById('error');
    if (error.textContent) {
      const missing = currentItems().filter(item => state().answers[item.id] === undefined).length;
      error.textContent = missing ? `本组还有 ${missing} 道题未作答。` : '';
    }
  });
  document.addEventListener('click', event => {
    if (event.target.closest('.skip')) { event.preventDefault(); main.focus(); return; }
    if (screen === 'atlas' || screen === 'big-five-atlas') {
      const card = event.target.closest(`main a[href^="#${screen}/"]`);
      if (card) {
        lastAtlasCard = {code:card.hash.split('/')[1], top:window.scrollY};
        history.replaceState({...history.state, atlasCard:lastAtlasCard}, '');
      }
    }
    if (event.target === layer) { dismissDialog(); return; }
    const button = event.target.closest('[data-action]');
    if (!button) return;
    if (['guide','privacy','clear','restart'].includes(button.dataset.action) && !history.state?.atlasDialog) {
      history.pushState({...history.state, atlasDialog:button.dataset.action, atlasTrigger:button.id || null}, '');
    }
    switch (button.dataset.action) {
      case 'learn': event.preventDefault(); go('learn'); break;
      case 'cover-motion':
        coverPaused = !coverPaused;
        try { sessionStorage.setItem('type-atlas.cover-paused', coverPaused ? '1' : '0'); } catch { /* Keep the page-local choice. */ }
        button.closest('.studio-cover').classList.toggle('motion-paused', coverPaused);
        button.setAttribute('aria-pressed', String(coverPaused));
        button.querySelector('span').textContent = coverPaused ? '继续动效' : '暂停动效';
        break;
      case 'home': go('home'); break;
      case 'guide': guide(); break;
      case 'privacy': openDialog('隐私说明','<p>答题和计分都在你的设备上完成，无需提供姓名、微信号或手机号。转发链接不包含你的答案和报告。</p><h3>本机记录</h3><p>浏览器允许保存时，使用同一设备、同一浏览器打开即可续答或查看结果。共用这个浏览器的人也可能看到记录。存储受限时请留在当前页面，刷新或关闭可能丢失新进度。</p><p>页底的“清除本机记录”可清理各版本的作答。若浏览器阻止删除，页面会提示如何清理剩余记录。</p><h3>网页访问</h3><p>托管平台可能记录 IP 地址、访问时间等常规访问日志。</p>'); break;
      case 'close': dismissDialog(); break;
      case 'next': next(); break;
      case 'prev': changeGroup(state().page-1,true); break;
      case 'review': state().page=0; save(); go('review/' + active); break;
      case 'result': go('result/' + active); break;
      case 'clear': confirmWipe(false); break;
      case 'restart': confirmWipe(true); break;
      case 'wipe': wipe(false); break;
      case 'wipe-restart': wipe(true); break;
    }
  });
  document.addEventListener('keydown', event => {
    if (layer.hidden) return;
    if (event.key === 'Escape') { dismissDialog(); return; }
    if (event.key !== 'Tab') return;
    const focusable = dialog.querySelectorAll('button,a[href]');
    const first = focusable[0], last = focusable[focusable.length-1];
    if (event.shiftKey && (document.activeElement === first || document.activeElement === dialog)) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  });
  function restoreOverlay() {
    const action = history.state?.atlasDialog;
    if (!['guide','privacy','clear','restart'].includes(action)) return;
    const original = document.getElementById(history.state.atlasTrigger);
    const trigger = original?.dataset.action === action ? original : [...document.querySelectorAll('[data-action]')].find(el => el.dataset.action === action && !el.hidden);
    if (trigger) { trigger.focus({preventScroll:true}); trigger.click(); }
  }
  window.addEventListener('popstate', () => {
    if (location.hash !== renderedHash) return;
    if (!layer.hidden && !history.state?.atlasDialog) { closeDialog(); return; }
    if (history.state?.atlasDialog) { restoreOverlay(); return; }
    render(true, true);
  });
  window.addEventListener('hashchange', () => { render(true, true); restoreOverlay(); });
  window.addEventListener('storage', event => {
    if (event.key === retiredStorageKey) { updateStorage(); return; }
    const changes = Object.keys(editions).filter(key => event.key === null || event.key === editions[key].storageKey);
    if (!changes.length) return;
    const inQuestions = screen === 'test' || screen === 'review';
    const previous = state();
    changes.forEach(key => {
      const next = readState(editions[key], states[key]);
      if (key === active && inQuestions) {
        // A different tab may save its own reading position. Keep this tab's group if reachable.
        const missing = edition().items.findIndex(item => next.answers[item.id] === undefined);
        const lastReachable = missing < 0 ? pageCount()-1 : Math.floor(missing/pageSize);
        next.page = Math.min(previous.page, lastReachable);
      }
      states[key] = next;
    });
    updateStorage();
    if (['atlas','type','big-five-atlas','trait','learn'].includes(screen)) return;
    if (screen !== 'home' && !changes.includes(active)) return;
    if (inQuestions && state().page === previous.page && (screen !== 'review' || state().finished) && (active !== 'legacy' || answered(active))) {
      for (const input of main.querySelectorAll('input[type="radio"]')) {
        input.checked = state().answers[input.name] === Number(input.value);
      }
      const marked = main.querySelectorAll('fieldset.missing');
      for (const fieldset of marked) {
        if (fieldset.querySelector('input:checked')) setQuestionError(fieldset,false);
      }
      if (marked.length) {
        const remaining = main.querySelectorAll('fieldset.missing').length;
        document.getElementById('error').textContent = remaining ? `本组还有 ${remaining} 道题未作答。` : '';
      }
      updateCount();
    } else if (!layer.hidden) {
      pendingSharedView = true;
    } else if (screen !== 'result' || !state().finished || edition().items.some(item => state().answers[item.id] !== previous.answers[item.id])) {
      render();
    }
  });
  render(false, true);
  restoreOverlay();
})();
