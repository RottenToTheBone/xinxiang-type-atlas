(function () {
  'use strict';

  // These creator-only alternatives keep the same scoring direction while reducing
  // pressure to give the courteous or professionally expected answer.
  const revisedPrompts = {
    'live-tf02': '两种改版办法都有吸引力时，我习惯先并排列出各自的投入和预期效果，再作选择。',
    'live-tf03': '访谈里有两段素材都值得保留时，哪段对嘉宾本人更有意义，常是我先考虑的。',
    'live-tf08': '从两个都适合播的观众故事里挑一个时，我通常先看哪个更贴近这个直播间共同在意的事。'
  };
  const core = window.STREAM_CORE.slice(0, 32).map(item =>
    revisedPrompts[item.id] ? { ...item, text: revisedPrompts[item.id] } : item
  );
  const scenes = [
    {
      id: 'creator-33', topic: '直播控场', cue: '连麦比预期精彩',
      text: '嘉宾刚开始讲一段很吸引人的经历，你原先约好的示范环节快到了。两段都来得及做，你会怎么衔接？',
      options: [
        { label: '请嘉宾讲完眼前这一幕，然后按约定进入示范', approach: 'route' },
        { label: '先让故事顺着现场反应展开，稍后再接入示范', approach: 'live' }
      ]
    },
    {
      id: 'creator-34', topic: '直播控场', cue: '两条话题都能接',
      text: '公屏刚提到两个都有素材可讲的话题，你有十分钟可以自由安排。你会先怎么定顺序？',
      options: [
        { label: '各接一句，看看大家更想继续哪一条', approach: 'live' },
        { label: '挑一条作为主线，先告诉大家两段怎么排', approach: 'route' }
      ]
    },
    {
      id: 'creator-35', topic: '直播控场', cue: '老观众发起小游戏',
      text: '一个熟悉的观众提议插入小游戏，你也愿意玩，本场还有一段尚未讲到。你更想在哪个时点接？',
      options: [
        { label: '先玩一轮，把这一轮的收尾当作转场', approach: 'live' },
        { label: '约在当前段落收尾时开始，让大家知道还要等多久', approach: 'route' }
      ]
    },
    {
      id: 'creator-36', topic: '直播控场', cue: '内容顺序交给你',
      text: '搭档交给你三段都已准备好的素材，由你现场决定顺序。你更愿意怎么开头？',
      options: [
        { label: '先讲清整场要回答的问题，再按这条线串起素材', approach: 'route' },
        { label: '先播最能引起好奇的一段，再按现场提问选下一段', approach: 'live' }
      ]
    },
    {
      id: 'creator-37', topic: '公屏互动', cue: '观众集中提问',
      text: '十几条提问围着同一个主题，却各有一点不同。你准备先用两分钟互动，会怎样用？',
      options: [
        { label: '邀请一位观众补充他的具体情况，顺着个案聊下去', approach: 'dialogue' },
        { label: '把相近的问题并在一起，先回应大家都提到的部分', approach: 'group' }
      ]
    },
    {
      id: 'creator-38', topic: '公屏互动', cue: '邀请观众聊经历',
      text: '讲完自己的经历后，你想让观众也参与进来。你更倾向从哪一句开始？',
      options: [
        { label: '“大家想到的是什么情况？可以各打一个关键词，我从常出现的情况聊起。”', approach: 'group' },
        { label: '“刚才有人也碰到过，你愿意讲讲当时发生了什么吗？”', approach: 'dialogue' }
      ]
    },
    {
      id: 'creator-39', topic: '公屏互动', cue: '经验出现分歧',
      text: '观众对同一个做法说出了不同体验。你希望这段讨论能留下可用的信息，会先做什么？',
      options: [
        { label: '整理几类体验，请大家指出各自的适用条件', approach: 'group' },
        { label: '请一位愿意展开的观众说个例子，再问一个细节', approach: 'dialogue' }
      ]
    },
    {
      id: 'creator-40', topic: '公屏互动', cue: '准备结束问答',
      text: '问答还剩最后两分钟，几条留言都有继续聊的价值。你希望怎样结束这一段？',
      options: [
        { label: '把刚才的一段具体对话聊完整，请对方确认是否答到了', approach: 'dialogue' },
        { label: '汇总大家重复提到的两点，用它们结束这轮问答', approach: 'group' }
      ]
    },
    {
      id: 'creator-41', topic: '选品话术', cue: '用品第一次亮相',
      text: '你准备第一次介绍一件自己实际用过的桌面用品。你会把哪段内容放在最前面？',
      options: [
        { label: '用镜头展示一次真实操作，让人先看到它怎么工作', approach: 'demo' },
        { label: '先讲两个使用场景，帮观众判断哪个更像自己', approach: 'fit' }
      ]
    },
    {
      id: 'creator-42', topic: '选品话术', cue: '两款型号怎么挑',
      text: '有人问两款你都用过的型号该怎么挑，你有时间演示，也有时间追问。你会先做什么？',
      options: [
        { label: '问对方最常在哪里用，按他的使用条件缩小选择', approach: 'fit' },
        { label: '用同一个任务操作两款，请他先看实际差别', approach: 'demo' }
      ]
    },
    {
      id: 'creator-43', topic: '选品话术', cue: '解释一个使用限制',
      text: '这件东西有一个已确认的使用限制。除了说清限制本身，你希望再用哪种方式帮助观众判断？',
      options: [
        { label: '描述最容易遇到限制的两种日常情况，让观众对照', approach: 'fit' },
        { label: '展示在允许条件内的实际表现，再指出它做到哪里为止', approach: 'demo' }
      ]
    },
    {
      id: 'creator-44', topic: '选品话术', cue: '收尾只留一个画面',
      text: '介绍结束前还可以留一个画面，帮助观众回想刚才讲过的东西。你更想留下哪一画面？',
      options: [
        { label: '同一任务的对照镜头，配上已实际观察到的差异', approach: 'demo' },
        { label: '两种需求各自对应的选择条件，邀请观众自行对照', approach: 'fit' }
      ]
    },
    {
      id: 'creator-45', topic: '抗压心态', cue: '忘了下一句',
      text: '直播中突然忘了下一句，提纲和备用画面都在手边。你平时更容易靠哪种做法接回来？',
      options: [
        { label: '给自己几秒看提纲，再从刚才没讲完的一句接下去', approach: 'pause' },
        { label: '先切到熟悉的备用画面，讲完这一小段再回来', approach: 'switch' }
      ]
    },
    {
      id: 'creator-46', topic: '抗压心态', cue: '演示连续不顺',
      text: '一段演示连续两次没有出现预期效果，你已经说明现场情况。你想怎样把节奏稳下来？',
      options: [
        { label: '暂时换到下一个熟悉环节，给这段演示留个回访时间', approach: 'switch' },
        { label: '先停一小会儿检查一个关键步骤，再决定是否继续', approach: 'pause' }
      ]
    },
    {
      id: 'creator-47', topic: '抗压心态', cue: '读留言时注意力散了',
      text: '信息一下涌进来，你发现自己没听清搭档上一句话。此刻哪种做法更能帮你重新集中？',
      options: [
        { label: '请搭档再说一遍重点，给自己一点时间把话接稳', approach: 'pause' },
        { label: '把眼前这个环节短暂交给搭档，自己理清后再接话', approach: 'switch' }
      ]
    },
    {
      id: 'creator-48', topic: '抗压心态', cue: '口误后需要找回节奏',
      text: '你已经当场更正了一处口误，但发现自己还惦记着它。你接下来更想怎么做？',
      options: [
        { label: '先切入一个准备充分的例子，从熟悉的内容重新起步', approach: 'switch' },
        { label: '短暂停一下，确认更正已经讲清，再接回原来那段', approach: 'pause' }
      ]
    }
  ];

  // Only labels and copy authored in this file reach the report's HTML.
  const approachNames = {
    '直播控场': ['先定主线', '跟进现场'],
    '公屏互动': ['集中回应', '个别追问'],
    '选品话术': ['实物演示', '按需求比较'],
    '抗压心态': ['短暂停顿再接回', '切换环节或交接']
  };

  function summarize(topic, firstApproach, answers) {
    const rows = scenes.filter(scene => scene.topic === topic).map(scene => {
      const value = answers[scene.id];
      return { scene, choice: scene.options[value] };
    });
    const first = rows.filter(row => row.choice.approach === firstApproach);
    const second = rows.filter(row => row.choice.approach !== firstApproach);
    const mode = first.length === second.length ? 'mixed' : first.length > second.length ? 'first' : 'second';
    const examples = first.length && second.length ? [first[0], second[0]] : rows.slice(0, 2);
    const [a, b] = approachNames[topic];
    const counts = `${topic}这 4 题中，“${a}”选了 ${first.length} 次，“${b}”选了 ${second.length} 次。`;
    return { mode, examples, counts };
  }

  function evidence(summary) {
    const examples = summary.examples.map(({ scene, choice }) => `<p class="chosen"><span>${scene.cue}</span>${choice.label}</p>`).join('');
    return `<p>${summary.counts}</p>${examples}`;
  }

  function panel(title, subtitle, content, open = false) {
    return `<details class="case-panel"${open ? ' open' : ''}><summary><span>${title}</span><small>${subtitle}</small></summary><ul><li>${content}</li></ul></details>`;
  }

  const flowCopy = {
    first: '几次临场取舍里，你多选了先定主线、约好回来时间。可以让新观众一进来就知道现在讲到哪里。',
    second: '几次临场取舍里，你多选了先接眼前的反应、再决定下一段。可以把观众的一句话变成下一段内容的起点。',
    mixed: '有时你想守住主线，有时愿意让现场决定下一段。可以标出必须讲完的一段，把另一段留给现场。'
  };
  const chatCopy = {
    first: '公屏有很多声音时，你多选了归并共同点。可以用一句话先回应一组观众，再请他们补充例外。',
    second: '公屏有很多声音时，你多选了追问一个具体经历。可以聊完一位观众后，再向新进来的人补一句背景。',
    mixed: '公屏互动可以尝试两步走。先听一个具体故事，再问有多少人遇到过相似情况。'
  };
  const personaTitles = {
    first:  { first: '带大家沿主线拆问题', second: '带着提纲听一个人的故事', mixed: '用主线串起公屏与个案' },
    second: { first: '从公屏热点组织话题', second: '从一来一往的对话展开', mixed: '顺着现场找话题入口' },
    mixed:  { first: '在固定环节里整理大家的问题', second: '给个案对话留一段弹性时间', mixed: '在主题主持与现场对话间切换' }
  };
  const lanes = {
    first: {
      title: '实测对照与操作拆解',
      idea: '可以从熟悉的一类日用品或创作工具做起。每期只挑一个看得见的差异，用相同任务演示，给观众自己判断的机会。',
      action: '选两件亲自用过的物品，在相同条件下完成同一动作。讲清比较条件，再请观众各说出一个看得见的差异。',
      check: '回放时挑两条相关回应，核对它们是否指向镜头展示过的差别。没有收到回应，就记下哪一步还可以拍得更清楚。'
    },
    second: {
      title: '按使用场景做选择问答',
      idea: '可以做“一件东西适合什么情况”的栏目，从空间、频率或操作习惯里挑一个真实条件，再解释选择会怎样变化。',
      action: '围绕一种你熟悉的用品，准备两个使用条件不同的例子。先请观众报出自己的条件，再演示它怎样影响选择。',
      check: '回看两条提问，看看观众是否说出了使用条件。若问得仍很笼统，下次把开头的问题缩窄到一个具体条件。'
    },
    mixed: {
      title: '先看实测，再按需求选',
      idea: '可以把你用到的两种讲法做成一个短环节。用一段实物对比打底，再说明这个差异在什么场景下重要。',
      action: '选一件熟悉的用品，用一分钟展示一个可见差异，再用一分钟讲两种使用情况。最后问观众哪种情况值得继续演示。',
      check: '把相关留言分成“问表现”和“问适用条件”两类，各留一句原话。下一场用它们决定哪一段需要讲得更具体。'
    }
  };
  function report(answers = {}) {
    if (!answers || scenes.some(scene => answers[scene.id] !== 0 && answers[scene.id] !== 1)) {
      return '<section class="case-report"><h2>主播实战建议</h2><p class="lead">完成 16 道直播现场题后，即可查看根据所选做法整理的建议。</p></section>';
    }
    const flow = summarize('直播控场', 'route', answers);
    const chat = summarize('公屏互动', 'group', answers);
    const sales = summarize('选品话术', 'demo', answers);
    const pressure = summarize('抗压心态', 'pause', answers);
    const lane = lanes[sales.mode];
    const neutral = core.every(item => answers[item.id] === 0);
    const neutralNote = neutral ? '前 32 题都选了居中，仍可单独对照下列现场选择。' : '';
    const persona = panel('可尝试的主播人设', '控场与公屏',
      `<h4>${personaTitles[flow.mode][chat.mode]}</h4><p>${flowCopy[flow.mode]}${chatCopy[chat.mode]}</p>${evidence(flow)}${evidence(chat)}`, true);
    const lanePanel = panel('可以试播的内容赛道', '选品与表达',
      `<h4>${lane.title}</h4><p>${lane.idea}</p><p>这条建议针对内容的呈现方式。具体品类可结合你亲自使用过的素材和观众已有的问题来选。</p>${evidence(sales)}`);
    const recoveryTips = {
      first:'可以在提纲上写下一句接回的话，给自己留几秒核对。',
      second:'可以准备一个熟悉的备用环节，并标出从哪里切回原来的内容。',
      mixed:'可以同时备一句接回提示和一个简短备用环节，按当时的情况选择。'
    };
    const recovery = panel('卡住时怎么接回来', '本场应对',
      `<h4>给下一场留一个接回点</h4><p>${recoveryTips[pressure.mode]}</p>${evidence(pressure)}`);
    const experiment = panel('下一场的小实验', '一次只试一个环节',
      `<h4>${lane.title}</h4><p class="case-tip"><span>现场怎么试</span>${lane.action}</p><p class="case-tip"><span>下播后复盘</span>${lane.check}</p>`);
    return `<section class="case-report"><div class="section-heading"><h2>主播实战建议</h2><p class="lead">以下建议来自后 16 道现场题的具体选择，独立于四维计分。${neutralNote}下次开播可挑一条试试，再用回放判断是否适合。</p></div>${persona}${lanePanel}${recovery}${experiment}</section>`;
  }

  window.CreatorAssessment = { items: [...core, ...scenes], core, report };
})();
