(function () {
  'use strict';

  const previous = window.CreatorAssessment;
  // Preserve the original IDs and keys for earlier answers to the same preferences.
  const soloPrompts = {
    'live-ei01':'有个话题还没想透时，我喜欢把它带到公屏上，边聊边理清自己的思路。',
    'live-ei02':'一场和观众聊得很尽兴的直播结束后，我通常想独处一会儿，让自己缓下来。',
    'live-tf03':'从一则获准分享的观众故事里挑片段时，我通常先想哪一段对讲述者本人更有意义。',
    'live-ei05':'一段小游戏既能自己演示，也能边玩边和公屏对话时，我更享受一来一往的过程。',
    'live-tf05':'公屏上对一个做法有不同意见时，我习惯先把各自给出的理由摆出来比较。',
    'live-sn05':'观众留言说“那天特别忙”时，我最想追问的是当天具体发生了哪些事。',
    'live-jp05':'聊一段观众留言时，我喜欢让下一道问题跟着刚收到的回应自然生出来。',
    'live-jp06':'一期直播要准备好几天时，我喜欢先定下哪一天完成哪一步。',
    'live-tf07':'开播前时间有限时，我通常先看每项准备能解决本场的哪个问题，再决定怎么分配精力。',
    'live-jp07':'同一个例子既能作开场也能放在结尾时，我喜欢开播前就定好在哪里讲。',
    'live-ei08':'在直播间和熟悉的观众聊近况时，我常常是边说边弄清自己最近在意什么。'
  };
  const core = previous.core.map(q => soloPrompts[q.id] ? { ...q, text:soloPrompts[q.id] } : q);
  const soloScenes = {
    'creator-33': {
      cue:'一段故事比预期更受关注',
      text:'你刚讲起一段亲身经历，公屏还想听后续，原定的示范环节也快到了。两段都来得及做，你会怎么衔接？',
      labels:['讲完眼前一个片段，按原定时间开始示范','先顺着观众的兴趣展开故事，稍后再接入示范']
    },
    'creator-36': {
      cue:'自己决定素材顺序',
      text:'你手边有三段都已准备好的素材，可以自己决定播放顺序。你更愿意怎么开头？'
    },
    'creator-47': {
      cue:'公屏消息打断思路',
      text:'公屏一下涌进很多留言，你发现自己忘了刚才讲到哪一步。此刻哪种做法更能帮你重新集中？',
      labels:['停几秒看一眼提纲，从原先那一步重新讲起','先切到手边熟悉的小环节，等思路理清再回来']
    }
  };
  const scenes = previous.items.slice(previous.core.length).map(q => {
    const replacement = soloScenes[q.id];
    if (!replacement) return q;
    const { cue, text, labels } = replacement;
    const options = labels ? q.options.map((option, i) => ({ ...option, label:labels[i] })) : q.options;
    return { ...q, cue, text, options };
  });
  const poles = {
    ...window.STREAM_POLES,
    E:{ label:'外向', meaning:'梳理直播思路时，和观众交流、听到新的回应，可能更容易带出你的下一句话。' },
    J:{ label:'判断', meaning:'组织一场直播时，你可能希望提前定下主要环节，清楚接下来要讲哪一段。' }
  };
  const profiles = {
    ...window.STREAM_PROFILES,
    ESTJ:{
      title:'先弄清条件，再定下流程',
      description:'准备一场互动直播时，你可能会问问观众需要看哪一步，再对照时间和手边素材排出顺序。遇到两个都值得讲的问题，你可能喜欢用同一条标准来取舍。',
      prompt:'回看一次你临时调整顺序的片段。当时用的判断标准是什么，下次能提前准备哪个环节？'
    },
    ENFJ:{
      title:'让不同的留言回到共同关心的事',
      description:'几位观众各自讲出经历时，你可能喜欢通过追问，找出他们共同在意的问题。主题清楚以后，你可能会为接下来的讨论定一个大家容易跟上的落点。',
      prompt:'下一场把你听到的共同问题用一句话说出来，请观众看看，你的理解有没有遗漏他们在意的细节。'
    },
    ENTJ:{
      title:'围绕直播目标选路线',
      description:'探索一个新栏目时，你可能喜欢边和观众交流边比较几种做法，再按目标选出优先尝试的一种。确定方向后，你可能会主动把下一场要验证什么讲清楚。',
      prompt:'回看一次你做过的栏目调整。哪种能实际看到的变化，可以帮助你判断有没有接近当初的目标？'
    }
  };

  const directions = [
    { key:'teach', name:'知识讲解与技能教程',
      trial:'选一个你亲自做过的小任务，现场拆成三步。请观众指出哪一步最想看你再做一次。',
      observe:'记下被追问的是操作细节还是前置知识，并记下这段示范实际用了多少准备时间。' },
    { key:'play', name:'娱乐互动与轻挑战',
      trial:'准备一个只需一句话就能解释规则的小游戏。试播两轮，第二轮让观众决定一个小变化。',
      observe:'记录是否有人在听完规则后直接参与，以及你是否愿意再准备一轮不同玩法。' },
    { key:'talk', name:'人物故事与公屏对话',
      trial:'选一段自己的经历或获准讲述的真实故事，用五分钟讲出起因、转折和结果。留一个问题给公屏，没有留言时也能自己把故事讲完。',
      observe:'回看哪些具体细节交代清楚了。若有人回应，记录他们最想听哪一段后续。' },
    { key:'test', name:'产品实测与选购参考',
      trial:'从熟悉的物品里选两件，在同一任务下演示。先说明当初为什么把它们列入候选，再展示可观察的差异。',
      observe:'记下观众追问的是实测条件还是适用人群，以及再做一次这样的比较需要哪些样品。' },
    { key:'life', name:'生活记录与陪伴分享',
      trial:'围绕一个你经常做的日常活动，拍三个具体片段，边展示边解释当时为什么这么做。',
      observe:'记下观众主动接话的生活细节，再回看哪些片段适合持续记录、哪些你更想保留给自己。' }
  ];

  const firstInstruction = '每题选目前最贴近你的一项。若有几项都符合，选这段时间最突出的一个，其余方向仍可在试播中比较。';
  const secondInstruction = '只按你实际收到的反馈、手边的条件和本轮安排作答。还没开播或没有相应线索时，可以直接选最后一项。';
  function directionQuestion(number, kind, cue, text, labels) {
    return {
      id:'studio-direction-' + number,
      section:number < 53 ? '内容方向 · 意愿与经验' : '内容方向 · 观众与条件',
      instruction:number < 53 ? firstInstruction : secondInstruction,
      topic:'内容方向', kind, cue, text,
      options:labels.map((label, i) => ({ label, direction:directions[i]?.key || null }))
    };
  }
  const directionItems = [
    directionQuestion(49,'interest','想持续投入的内容','如果连续四周做同一个栏目，哪件事是你自己最愿意反复做的？',[
      '讲清一个知识点或带人完成一项操作','设计可以和观众一起玩的互动环节','讲一段真实的人物经历，再顺着公屏关心的细节展开',
      '比较自己用过的物品，讲清它们各适合什么情况','记录自己的日常过程，和观众分享当时的观察','还没找到想连续做四周的方向'
    ]),
    directionQuestion(50,'interest','自发做过的准备','回想最近一个月，在没人要求时，你最常主动为哪件事做准备？',[
      '把熟悉的做法整理成别人也能跟着走的步骤','想新的游戏规则、笑点或互动挑战','围绕一段真实经历列出值得展开的问题，整理人物细节',
      '实际比较候选物品，考虑什么值得拿出来介绍','拍下有意思的生活片段，想想怎样把它讲给别人','没有特别突出的一项，或近期没做过这些准备'
    ]),
    directionQuestion(51,'experience','已亲自做过的事','以下哪类事情，你能说出至少两个自己实际做过的例子？可以包括线下经历。',[
      '教别人完成过某件事，知道他们在哪一步容易卡住','组织过小游戏或互动场合，试过怎样让人跟上规则','讲述或追问过人物经历，能说出哪些具体细节推动了故事',
      '亲自比较过候选产品，也能说出某件被淘汰的理由','持续记录过某种日常或兴趣，能回看不同时刻的变化','目前想不出两次这样的经历'
    ]),
    directionQuestion(52,'experience','能直接回看的材料','如果现在从自己的资料里挑一份过去做过的材料，你手里最能直接拿出哪一种？',[
      '自己写过的步骤、讲义或演示片段','自己用过的玩法和一次实际执行的记录','自己的故事提纲、笔记，或获准使用的真实谈话记录',
      '自己做过的选品比较、样品试用或条件对照记录','一组自己拍摄、能连起来讲清过程的日常记录','目前没有能拿出来的材料'
    ]),
    directionQuestion(53,'audience','收到的实际提问','过去一个月，在直播、公屏、作品评论或试播反馈里，看过你内容的人实际提过哪一类要求？',[
      '希望我把某种做法讲明白，最好能跟着做','想和我再玩一轮，或者想参加一个互动环节','想知道某段经历的后续，希望我继续问或继续聊',
      '希望我比较几件物品，解释具体用起来有什么差异','想持续看我做某件日常小事，或一起聊相关生活经验','暂时没有收到过这类明确要求'
    ]),
    directionQuestion(54,'audience','反复出现的观众线索','看过你内容的人给过哪些反馈？哪种需求由不同观众提过，或有人过一阵又来追问？',[
      '能不能细讲某一步、再示范一次','什么时候再办上次那样的互动或挑战','能不能再讲一段类似的人物经历，或把一个人的故事聊得更深',
      '能不能用同一条件再比较两款，或说说适用限制','能不能继续更新那个生活过程、项目进度或日常片段','反馈还太少，或没有重复出现的需求'
    ]),
    directionQuestion(55,'resources','下周真实可用的条件','按下周能支配的时间、素材和场地，你最容易完整试播哪一种？',[
      '有一项熟悉的技能和演示材料，可以安排一次教学','场地和玩法已经具备，可以组织一轮现场互动','有能独自讲述的真实经历或获准分享的故事素材，有时间准备',
      '有可比较的实物、使用条件和时间，可以做一次实测','有可持续记录的日常活动，也有合适的拍摄边界','暂时没有合适条件，或还没确认'
    ]),
    directionQuestion(56,'defer','本轮明确想暂缓的方向','考虑自己的时间、兴趣和边界，本轮你明确想先暂缓哪一种？如果都愿意试，可以选择最后一项。',[
      '先暂缓准备教程和答疑','先暂缓组织游戏和高频互动','先暂缓整理人物素材和准备故事问答',
      '先暂缓搜集样品、测试和比较','先暂缓拍摄或公开自己的日常','暂时没有明确想排除的方向'
    ])
  ];

  const items = [...core, ...scenes, ...directionItems];
  function selected(item, answers) {
    const index = answers?.[item.id];
    return Number.isInteger(index) ? item.options[index] : undefined;
  }
  function panel(title, detail, content, open = false) {
    return `<details class="case-panel"${open ? ' open' : ''}><summary><span>${title}</span><small>${detail}</small></summary><ul>${content}</ul></details>`;
  }
  function section(title, intro, blocks) {
    return `<section class="case-report"><div class="section-heading"><h2>${title}</h2><p class="lead">${intro}</p></div>${blocks}</section>`;
  }
  function quote(cue, text) {
    return `<p class="chosen"><span>${cue}</span>${text}</p>`;
  }

  const kindNames = { interest:'意愿或自发准备', experience:'既往经验或材料', audience:'实际观众反馈', resources:'制作条件' };

  function directionReport(answers) {
    const records = directionItems.map(item => ({ item, option:selected(item, answers) }));
    const deferred = records.find(r => r.item.kind === 'defer').option.direction;
    const observed = directions.map(direction => {
      const lines = records.filter(r => r.item.kind !== 'defer' && r.option.direction === direction.key);
      const kinds = new Set(lines.map(r => r.item.kind));
      return { ...direction, lines, kinds, support:[...kinds].filter(kind => kind !== 'interest').length };
    });
    const eligible = observed.filter(d => d.key !== deferred && d.kinds.has('interest'));
    const best = Math.max(0, ...eligible.map(d => d.support));
    const leaders = eligible.filter(d => d.support === best);
    const longTerm = directions.find(d => d.key === records[0].option.direction);
    let title, detail;
    if (!leaders.length) {
      title = '本轮先收集选题线索';
      detail = '目前还没有同时出现意愿或自发准备、且本轮愿意试的方向。可以先挑自己愿意尝试的一件具体小事，做一个五分钟样段，再记录准备负担和真实回应。';
    } else if (leaders.length > 1) {
      title = '两条方向都值得先试一小段';
      detail = '一条来自你愿意持续做的内容，另一条来自你最近主动做过的准备。两边得到同样多种类的其他线索支持，可各做一次同样时长的小样，再比较准备负担和真实提问。';
    } else {
      title = (best ? '可以先试' : '先做一个小样') + ' · ' + leaders[0].name;
      detail = leaders[0].key === longTerm?.key ? '这是你明确选为愿意持续四周的方向。'
        : '这是你近期自发准备过的方向。仅凭一次准备，还需要核实下个月是否愿意持续。';
      if (longTerm && longTerm.key !== deferred && longTerm.key !== leaders[0].key) {
        detail += `你更想长期做的是“${longTerm.name}”，也可以保留作下一场的比较。`;
      }
      detail += best ? '其他来源也提供了一些线索。先安排一次试播，再决定要不要持续。'
        : '目前缺少其他种类的支持线索，先做低成本试播，补充素材与实际反馈。';
    }
    const evidence = observed.filter(d => d.lines.length || d.key === deferred).map(d => {
      const parts = [...d.kinds].map(k => kindNames[k]).join('、');
      const status = d.key === deferred ? '本轮主动暂缓' : leaders.includes(d) ? '首轮可试' : d.kinds.has('interest') ? '另一个愿意尝试的方向' : '已有线索，尚待确认意愿';
      return `<li><h4>${d.name} · ${status}</h4>${parts ? `<p>本次选到的依据来自${parts}。</p>` : ''}${d.lines.map(r => quote(r.item.cue, r.option.label)).join('')}${d.key === deferred ? quote('本轮安排', records[7].option.label) : ''}</li>`;
    }).join('');
    const noFeedback = records.filter(r => r.item.kind === 'audience').every(r => !r.option.direction);
    const missing = noFeedback ? '<p>本次没有选到明确的观众需求。可以先独自录一小段，记下能否讲清内容和准备耗时。有真实观众反馈时，再核对他们具体问了什么。</p>' : '';
    const plans = leaders.length ? leaders.map(d => `<li><h4>${d.name}</h4><p class="case-tip"><span>现场怎么试</span>${d.trial}</p><p class="case-tip"><span>下播看什么</span>${d.observe}</p></li>`).join('')
      : '<li><h4>先做一份素材清单</h4><p>写下你能马上示范、能独自讲述或已经记录好的一件事。如果还没有现成材料，先记一个自己愿意回答的问题，再用五分钟试讲它。</p></li>';
    const readout = panel(title, '先做一场验证', `<li><p>${detail}</p>${missing}</li>` + plans, true);
    const basis = panel('查看方向建议的依据', '意愿、经验、反馈与条件',
      '<li><p>先保留你表达过意愿或做过自发准备、且本轮未暂缓的方向，再比较经验、观众反馈、制作条件三类线索。来自同一类的多条回答只计一种依据。没有选到某方向，可能只是另一项更突出。</p></li>' +
      (evidence || '<li><p>这次没有具体方向线索。可以在有过试播或收到反馈后再作对照。</p></li>'));
    return section('本轮可试的内容赛道', '对照你本人想做的事、手边的材料和已听到的需求。这里比较的是五类内容的试播起点，真实观众反馈仍需观察。', readout + basis);
  }

  const sceneReadings = [
    { topic:'直播控场', key:'route', names:['沿主线推进','顺着现场展开'],
      tips:['可以用一句开场提示交代本场主线，同时保留一个临时回应观众的问题。','可以让观众的一句回应成为下一段入口，给自己留一句可以接回主线的收尾提示。','可以固定一个必须讲完的环节，把另一个环节留给现场。'] },
    { topic:'公屏互动', key:'group', names:['集中回应','个别追问'],
      tips:['先归并常见问题，再邀请观众补充一个例外。','围绕一位观众具体追问，聊完后给新进来的人补一句背景。','先听一个人的经历，再问哪些观众遇到过类似情况。'] },
    { topic:'选品话术', key:'demo', names:['实物演示','按使用需求解释'],
      tips:['介绍已经了解的物品时，可以用同一任务展示实际差异。','可以先问使用者的条件，再解释哪项差异可能重要。','先展示一个差异，再举两个它会影响选择的使用场景。'] },
    { topic:'抗压心态', key:'pause', names:['短暂停顿核对','切换到备用环节'],
      tips:['给自己留几秒核对提纲，提前写下一句重新开口时可用的提示。','准备一个熟悉的小环节，明确从哪里切回主线。','可以备两种做法。还能讲清原步骤时，先暂停核对。一时接不上时，先切到熟悉的小环节。'] }
  ];
  function sceneReport(answers) {
    const summaries = sceneReadings.map(s => {
      const rows = scenes.filter(q => q.topic === s.topic).map(q => ({ cue:q.cue, choice:selected(q, answers) }));
      const a = rows.filter(r => r.choice.approach === s.key), b = rows.filter(r => r.choice.approach !== s.key);
      const index = a.length === b.length ? 2 : a.length > b.length ? 0 : 1;
      const shown = a.length && b.length ? [a[0],b[0]] : rows.slice(0,2);
      return { s, index, details:panel(s.topic, '4 道现场题', `<li><h4>${s.names[0]} ${a.length} 次 · ${s.names[1]} ${b.length} 次</h4><p>${s.tips[index]}</p>${shown.map(r => quote(r.cue,r.choice.label)).join('')}</li>`) };
    });
    const flow = ['按事先说好的主线推进','从观众反应中接出下一段','在主线与即兴之间切换'][summaries[0].index];
    const chat = ['把公屏相近的问题一起回应','从一位观众的故事入手','先听个案再回到公屏'][summaries[1].index];
    const flowText = summaries[0].index === 2 ? '控场的两种做法各选了两次，可以试试' : '这次控场选择更接近';
    let rehearsal = '';
    if (core.every(q => answers[q.id] === 0)) {
      rehearsal = '前 32 道偏好题都选了居中，仍可从这些具体场景挑一个开始试。';
    } else if (window.TypeScoring && core.every(q => Number.isInteger(answers[q.id]) && Math.abs(answers[q.id]) <= 2)) {
      const energy = window.TypeScoring.score(core,answers).dimensions.find(d => d.axis === 'EI');
      if (energy && !energy.near) rehearsal = energy.pole === 'E' ? '结合此次偏向交流的回答，可以在开场留一句观众容易回应的问题，再听听他们想知道什么。' : '结合此次偏向独处梳理的回答，试播前可以先自己试讲一遍。';
    }
    return section('可尝试的主播人设与现场做法', `${flowText}“${flow}”，互动上可以试试“${chat}”。${rehearsal}下面关于商品和压力的观察，分别限于介绍方式和卡住时的接回策略。`,summaries.map(r => r.details).join(''));
  }

  function report(answers = {}) {
    if (!items.filter(item => item.options).every(item => selected(item, answers))) {
      return section('主播实战建议','请先完成本版现场情境和内容方向题，再查看针对本次选择的建议。','');
    }
    return directionReport(answers) + sceneReport(answers);
  }
  window.CreatorStudio = { items, core, profiles, poles, report };
})();
