(function () {
  'use strict';

  // Each facet has one item for each pole in both the first and second pair.
  function facet(axis, key, name, left, right, prompts) {
    return {axis, key, name, left, right, prompts};
  }
  const facets = [
    facet('EI', 'ideas', '理清想法', '更容易在交谈中理清自己的想法。', '喜欢先独自梳理，再把成形的看法说出来。', [
      ['E','有件事还想不清时，我喜欢把零散的念头说给别人听，边聊边理顺。'],
      ['I','身边有人愿意讨论时，我仍喜欢先独自把问题在心里过一遍。'],
      ['I','讨论一个新提议前，我喜欢有一点独处的时间，好让自己的想法成形。'],
      ['E','对一个话题拿不准时，和熟人来回聊几句，往往能帮我弄清自己怎么看。']
    ]),
    facet('EI', 'recharge', '恢复精力', '在轻松互动中找回精神。', '用一段安静的独处恢复精神。', [
      ['I','和喜欢的人相处了大半天，我通常想自己安静一会儿。'],
      ['E','独自忙了几个小时后，和熟人一起做点小事常能让我重新提起精神。'],
      ['E','脑子有些疲倦时，我常想找个聊得来的人说说闲话，换换状态。'],
      ['I','事情一件接一件的日子里，最能让我缓过来的往往是一小段不受打扰的时间。']
    ]),
    facet('EI', 'conversation', '进入对话', '较早接话，在交谈中逐步参与。', '先听一会儿，等心里有了想说的话再加入。', [
      ['E','和几个熟人围坐聊天时，我喜欢很快接上一句，让对话展开。'],
      ['I','小组里聊到我熟悉的话题时，我也喜欢先听一阵再说。'],
      ['E','轻松的交流刚开始时，即使只想到半句话，我也乐意先接进来。'],
      ['I','老朋友轮流聊近况时，先听听大家说了什么，再轮到我，会让我更自在。']
    ]),
    facet('EI', 'share', '分享体验的时点', '较早把新鲜体验带进交流。', '喜欢先自己回味，再决定要不要分享。', [
      ['I','刚看完一部触动我的影片时，我更想暂时留着自己的感受。'],
      ['E','偶然发现一个有趣的地方，我常常当下就想告诉别人。'],
      ['I','生活里发生一件值得纪念的小事时，我喜欢先自己消化一阵。'],
      ['E','刚经历一件出乎意料的事，我会期待很快能和别人讲起它。']
    ]),
    facet('EI', 'company', '自选活动的互动量', '在可以自由选择的活动中，更享受结伴互动。', '在可以自由选择的活动中，更享受自己的节奏。', [
      ['E','周末想试一个小爱好时，如果有人也有空，我更期待结伴尝试。'],
      ['I','有一段完全自由的时间，我更想按自己的节奏做点喜欢的事。'],
      ['I','一项活动无论单独还是结伴都很方便时，我通常更享受独自体验。'],
      ['E','只是出去散一小段步时，若能顺便和人聊聊，我会觉得更有意思。']
    ]),

    facet('SN', 'learning', '理解新知识的入口', '从看得见的例子进入新知识。', '先搭起整体框架，再放进具体例子。', [
      ['S','第一次听到一个陌生概念，我最想先知道它在生活里是什么样子。'],
      ['N','翻开一本讲新领域的书时，我想先看看整本书围绕的核心问题。'],
      ['N','学习一项新技能时，我喜欢先弄懂各个环节在整体里占什么位置。'],
      ['S','别人介绍一种新做法时，我喜欢先看一次具体示范。']
    ]),
    facet('SN', 'retelling', '回述经历的重点', '习惯从经过、原话或细节讲起。', '习惯先提炼主题或整体印象。', [
      ['N','向朋友讲起一场展览时，我往往先说贯穿整场展览的那个想法。'],
      ['S','回想一次有意思的碰面，我很自然就会从当时的一句话或一个动作讲起。'],
      ['S','转述一次集体讨论时，我习惯先讲当时具体谈了哪几件事。'],
      ['N','讲起刚读完的故事时，我通常先说它给我的整体印象。']
    ]),
    facet('SN', 'signals', '留意消息中的线索', '先弄清消息直接呈现了什么。', '先留意几条消息之间可能的联系。', [
      ['S','听到邻里最近有些新变化，我最先想知道究竟发生了哪几件事。'],
      ['N','连续看到几条看似无关的消息时，我容易留意到它们之间可能的联系。'],
      ['N','大家分别说起各自的遭遇时，我常会想到这些事是不是反映了相似的变化。'],
      ['S','别人说一个地方“变化很大”时，我常会追问现场到底变了哪些地方。']
    ]),
    facet('SN', 'objects', '注意事物的用途', '先留意眼前可以怎样使用。', '容易联想到还有哪些用途可探索。', [
      ['N','看到一件设计特别的小物件，我容易想到它还能拿来做些什么。'],
      ['S','拿到新工具时，我先留意它眼下具体可以帮我做哪一步。'],
      ['S','逛到展示新设备的摊位时，我最想看它实际运行的样子。'],
      ['N','了解一项刚出现的服务时，我很自然就会想象它以后还有哪些用法。']
    ]),
    facet('SN', 'comparison', '比较事物的角度', '偏向比较可观察的具体特征。', '偏向比较形式背后的相似思路。', [
      ['N','看两件风格不同的作品时，我会留意创作者背后是否有相似的想法。'],
      ['S','比较两个陌生地方时，我容易先想到街道、声音或建筑上的具体差别。'],
      ['N','接触一种不熟悉的玩法时，我常联想到别的领域里遵循相似思路的活动。'],
      ['S','别人问两件物品像不像时，我习惯先比对它们具体的形状、材质或用法。']
    ]),

    facet('TF', 'choice', '做个人选择的依据', '先比较方案的理由、条件与取舍标准。', '先衡量每种选择对自己有什么意义。', [
      ['F','在几个都可行的活动中选一个时，我通常先问哪一项对自己更有意义。'],
      ['T','挑选要长期投入的项目时，我喜欢把几个选项放在同一套标准下比较。'],
      ['T','有两种办法都很吸引我时，我想先看看各自的理由能否支持结论。'],
      ['F','要把一段空闲时间固定给某件事时，我首先想到它和我看重的生活有哪些联系。']
    ]),
    facet('TF', 'exceptions', '衡量特殊情形', '先检视同一原则能否适用于不同的人。', '先了解当事人的处境，再衡量怎样处理。', [
      ['T','讨论是否为某件事破例时，我会先想，同样的理由换个人还成立吗。'],
      ['F','别人提出一个特殊请求时，我通常先从对方所处的情形来衡量。'],
      ['F','一项共同约定碰上特殊情况时，那条约定对眼前这个人意味着什么，会影响我的判断。'],
      ['T','两个人对同一项约定有不同理解时，我倾向于先找一条双方都能沿用的处理原则。']
    ]),
    facet('TF', 'allocation', '商量分工的依据', '先从事情本身的要求判断分工。', '先了解参与者的意愿与看重的部分。', [
      ['F','几个人商量怎样分工时，我会先问大家分别想参与哪一部分。'],
      ['T','一起筹备活动时，考虑由谁做哪件事，我通常先看各项任务的要求。'],
      ['T','一次合作要重新分配工作时，我习惯先按事情之间的依赖关系考虑怎么调整。'],
      ['F','合办一件事有好几种分法时，弄清哪一部分对谁格外有意义，有助于我作决定。']
    ]),
    facet('TF', 'feedback', '给出反馈的起点', '习惯先检视作品或建议本身的逻辑。', '习惯先围绕对方想表达或实现的东西回应。', [
      ['T','朋友请我看看一个想法时，我的反馈通常从它的理由是否连得起来开始。'],
      ['F','朋友让我评价一件作品时，我喜欢先弄清他自己最想通过它表达什么。'],
      ['F','给熟人提建议时，我常先从对方最在意的东西说起。'],
      ['T','别人请我评论一份提议时，我倾向于先说提议的哪些部分能支持它的目标。']
    ]),
    facet('TF', 'dispute', '衡量分歧的解决办法', '先比较不同主张依据的理由。', '先看解决方式对有关的人和关系有什么影响。', [
      ['T','面对两个相反的主张时，我习惯先比较各自主张所依据的理由。'],
      ['F','朋友之间有分歧时，一个解决办法会怎样影响他们今后相处，对我的判断很重要。'],
      ['F','一起讨论争议怎么收场时，我通常先看每个方案对当事人意味着什么。'],
      ['T','一次讨论陷入僵局时，我倾向于先找出双方理由中真正冲突的地方，再作取舍。']
    ]),

    facet('JP', 'time', '安排可支配的时间', '倾向先定出一段时间的基本安排。', '倾向为当下的兴趣预留可调整的时间。', [
      ['J','有半天可以自己支配时，我喜欢提前想好大致几点做什么。'],
      ['P','一个没有硬性安排的周末，我喜欢等到当天再看想做些什么。'],
      ['P','朋友约我出去玩，如果双方都方便，我喜欢给当天的活动留几段空白。'],
      ['J','准备在假日做几件喜欢的事时，先排个大概的时间表会让我更自在。']
    ]),
    facet('JP', 'closing', '定下选择的时点', '在条件足够时，较早选定一个方向会更自在。', '时间允许时，喜欢让几个可行选项继续并存。', [
      ['P','有几种都合适的选项，也不急着做决定时，我喜欢让它们暂时都留在考虑中。'],
      ['J','几个方案都可行时，早点选定一个，会让我更容易投入接下来的事。'],
      ['J','选哪项都不会影响他人时，我也喜欢把已能作出的决定尽早定下来。'],
      ['P','在选择的期限到来前，我喜欢保留改主意的余地，即使已经有了一个不错的选项。']
    ]),
    facet('JP', 'route', '动手时的路线', '先定一条路线，再沿着步骤动手。', '先迈出一步，再根据进展确定下一步。', [
      ['J','要自己动手做一件小东西时，我喜欢先定下主要步骤。'],
      ['P','做法完全由自己定时，我更喜欢先试第一步，让后面的路线逐渐浮现。'],
      ['J','准备一段分享时，我喜欢先定好开头、中段和收尾，再往里面放内容。'],
      ['P','布置一个可以慢慢调整的角落时，我喜欢边摆边决定下一个位置放什么。']
    ]),
    facet('JP', 'detours', '面对中途出现的新选项', '倾向先完成已选的安排，再考虑新选项。', '愿意把新选项直接纳入当下的安排。', [
      ['P','出游途中发现一个也想去的地方，时间宽裕时我喜欢顺势调整路线。'],
      ['J','途中冒出一个有趣的新点子时，我通常更想先按原来的安排走完这一段。'],
      ['P','整理资料时意外发现更有意思的方向，只要不影响别人，我喜欢当下就换个顺序。'],
      ['J','自己定好的休闲活动中途出现另一个选择时，我喜欢把新选择留到下次。']
    ]),
    facet('JP', 'stages', '划分阶段的方式', '喜欢先约定何时暂告一段落。', '喜欢根据实际进展决定何时收尾。', [
      ['J','打算试一个新做法时，我喜欢先约定试到什么时候，再回头作取舍。'],
      ['P','做没有截止时间的小项目时，我喜欢由实际进展来决定哪天算完成一段。'],
      ['P','和朋友讨论一个有意思的话题时，我更喜欢让内容本身决定何时收尾。'],
      ['J','几个人一起做一件长期的事时，我喜欢先说好怎样才算完成当前这一段。']
    ])
  ];

  const axisTitles = {EI:'精力方向', SN:'获取信息', TF:'判断依据', JP:'行动安排'};
  const poleNames = {E:'外向', I:'内向', S:'实感', N:'直觉', T:'思考', F:'情感', J:'判断', P:'感知'};
  const axes = Object.keys(axisTitles);
  const byAxis = Object.fromEntries(axes.map(axis => [axis, facets.filter(f => f.axis === axis)]));
  const orders = ['EI SN TF JP','TF JP EI SN','SN EI JP TF','JP TF SN EI','EI JP TF SN'];
  const core = [];
  for (let round = 0; round < 4; round++) {
    for (let group = 0; group < 5; group++) {
      const order = orders[(round + group) % orders.length].split(' ');
      for (const axis of order) {
        const f = byAxis[axis][(group + 2 * round + axes.indexOf(axis)) % 5];
        const [pole, text] = f.prompts[round];
        core.push({id:'gen-' + f.key + '-' + (round + 1), kind:'core', facet:f.key, axis, pole, text});
      }
    }
  }

  const regulation = [
    ['A','得到一条和预期不同的评价后，我通常先按自己原来的判断继续做一段。'],
    ['T','完成一件公开展示的事以后，我会想把自己的做法重新看一遍，看看有没有遗漏。'],
    ['T','事情已经告一段落，但结果还有些含糊时，我容易再找一条反馈来核对自己的判断。'],
    ['A','好几个人对我做的同一件事评价不同时，我通常能暂时沿用自己的衡量标准。'],
    ['T','有人给出一条意外的意见时，我倾向于再回看自己的选择，即使当下无需改动。'],
    ['A','做完一件把握不太大的事后，在有新线索之前，我倾向于先让这次判断告一段落。'],
    ['A','收到一句意思不太明确的评论时，我倾向于暂时保留自己对这次表现的原有看法。'],
    ['T','一次尝试没有给出明确结果时，我更想先复查自己当时依据了什么。']
  ].map(([pole, text], i) => ({id:'gen-reg-' + (i + 1),kind:'regulation',axis:'AT',pole,topic:'反馈后的自我调节',text}));

  const checks = [
    ['ideas-1','EI','I','有个还没想透的想法时，我喜欢先安静地理一理，再找人交换看法。'],
    ['learning-1','SN','S','初次接触陌生知识时，先给我一个实际例子，会更合我的习惯。'],
    ['exceptions-1','TF','F','考虑一次例外请求时，我倾向于从眼前这个人的具体处境想起。'],
    ['closing-1','JP','P','有几个都不错的选择、也没有人催我决定时，我喜欢先把它们都留着。']
  ].map(([pair, axis, pole, text], i) => ({id:'gen-check-' + (i + 1),kind:'consistency',pairedId:'gen-' + pair,axis,pole,topic:'相似情境对照',text}));

  const shortCore = core.slice(0, 40);
  const full = {items:[...core, ...regulation, ...checks], core};
  const short = {items:shortCore, core:shortCore};
  // “不受打扰” can also describe quiet time with others. Specify solitude for this
  // new edition while preserving the wording shown on archived 92-item answers.
  const mbtiCore = core.map(item => item.id === 'gen-recharge-4'
    ? {...item, text:'忙过一阵后，可以自己安排休息时间时，我通常更想独处一会儿来恢复精神。'}
    : item);
  const mbtiFull = {items:mbtiCore, core:mbtiCore};
  const versions = new Map([['full', full], ['short', short], ['mbti-full', mbtiFull]]);

  const functions = {
    Se:['外倾实感','从当下能看到、听到或实际接触的线索入手。例如先看东西怎样运转，再决定如何回应。'],
    Si:['内倾实感','拿当前经验和自己熟悉的参照作对照。例如走进常去的地方时，注意到今天哪里不同。'],
    Ne:['外倾直觉','由外部线索想到多条可能路径。例如听到别人的一句提议，马上联想到几种不同用途。'],
    Ni:['内倾直觉','把零散印象汇成内在的理解或方向。例如几次经历慢慢拼出一个值得继续追问的主题。'],
    Te:['外倾思考','借助外在标准或目标组织判断。例如先确定一项任务要达到什么条件，再比较办法。'],
    Ti:['内倾思考','检查概念与推理在自己理解中是否连贯。例如发现一句解释前后使用了不同的定义。'],
    Fe:['外倾情感','从人与人之间表达出来的需要和共同价值衡量做法。例如先了解参与者在意什么，再商量安排。'],
    Fi:['内倾情感','对照自己认同的价值判断取舍。例如两个选项都可行时，考虑哪种选择更符合内心的在意。']
  };
  const typeProcesses = {
    ISTJ:['Si','Te'], ISFJ:['Si','Fe'], INFJ:['Ni','Fe'], INTJ:['Ni','Te'],
    ISTP:['Ti','Se'], ISFP:['Fi','Se'], INFP:['Fi','Ne'], INTP:['Ti','Ne'],
    ESTP:['Se','Ti'], ESFP:['Se','Fi'], ENFP:['Ne','Fi'], ENTP:['Ne','Ti'],
    ESTJ:['Te','Si'], ESFJ:['Fe','Si'], ENFJ:['Fe','Ni'], ENTJ:['Te','Ni']
  };

  function leftSigned(item, answers) {
    return item.pole === item.axis[0] ? answers[item.id] : -answers[item.id];
  }
  function support(items, answers) {
    let left = 0, right = 0;
    for (const item of items) {
      const value = leftSigned(item, answers);
      if (value > 0) left += value;
      else right -= value;
    }
    return {left, right};
  }
  function panel(title, detail, rows, open = false) {
    return '<details class="case-panel"' + (open ? ' open' : '') + '><summary><span>' + title + '</span><small>' + detail + '</small></summary><ul>' + rows + '</ul></details>';
  }
  function section(title, intro, html) {
    return '<section class="case-report"><div class="section-heading"><h2>' + title + '</h2><p class="lead">' + intro + '</p></div>' + html + '</section>';
  }
  function facetReport(selected, answers) {
    const count = selected.core.length / facets.length;
    const panels = axes.map((axis, i) => {
      const [a, b] = axis;
      const rows = byAxis[axis].map(f => {
        const items = selected.core.filter(item => item.facet === f.key);
        const {left, right} = support(items, answers);
        let reading;
        if (!left && !right) reading = '这 ' + count + ' 题都选了居中，本次没有呈现方向。';
        else if (left === right) reading = '本次两端都有回答支持，分数相同。可以对照两种情境，看看条件发生了什么变化。';
        else reading = '从这组回答看，你可能' + (left > right ? f.left : f.right);
        return '<li data-facet="' + f.key + '"><h4>' + f.name + '</h4><p class="chosen"><span>本次得分</span>' + a + ' ' + poleNames[a] + ' ' + left + ' 分 · ' + b + ' ' + poleNames[b] + ' ' + right + ' 分</p><p class="case-tip"><span>本次解读</span>' + reading + '</p></li>';
      }).join('');
      return panel(axisTitles[axis], axis.split('').join(' / ') + ' · 5 项', rows, i === 0);
    }).join('');
    const intro = '这 20 个观察角度由本问卷自行设计，每项以 ' + count + ' 道题计分。每题给一端增加 0–2 分，每项两端合计最高 ' + (count * 2) + ' 分。题量有限，适合对照具体经历。';
    return section('20 项日常偏好', intro, panels);
  }
  function regulationReport(answers) {
    const {left, right} = support(regulation, answers);
    let reading = '两端都有作答支持，分数持平。可以回想哪些反馈会让你愿意复查，哪些反馈你会先放一放。';
    if (!left && !right) reading = '这 8 题全都选了居中，本次没有呈现方向。';
    else if (left > right) reading = '这次作答对“先保留原判断，等更多线索出现再调整”给出的支持分更高。';
    else if (right > left) reading = '这次作答对“重新检查原判断，通过额外反馈或回顾来调整”给出的支持分更高。';
    const difference = Math.abs(left - right);
    if (difference === 1 || difference === 2) reading += '两端只差 ' + difference + ' 分，一道题的选择就可能改变这一比较，可以结合具体情境一起看。';
    const row = '<li><h4>A 沿用判断 · T 重新检视</h4><p class="chosen"><span>本次得分</span>A ' + left + ' 分 · T ' + right + ' 分</p><p class="case-tip"><span>本次解读</span>' + reading + '</p></li>';
    return section('反馈后的自我调节', '这组 8 道附加题关注遇到不确定反馈时，你会先沿用判断还是再做检查。A/T 是本问卷给这两种反应使用的标记，独立于四字母组合。结果不能用来判断焦虑水平、抗压能力或心理健康。', panel('查看 A/T 对照', '8 道附加题', row));
  }
  function consistencyReport(answers) {
    const rows = checks.map(check => {
      const original = core.find(item => item.id === check.pairedId);
      const left = Math.sign(leftSigned(original, answers));
      const right = Math.sign(leftSigned(check, answers));
      let reading;
      if (left === 0 && right === 0) reading = '两题都选了居中。';
      else if (!left || !right) reading = '一题居中，另一题有方向，适合比较具体情境。';
      else if (left === right) reading = '换成相似的问法后，两题仍指向同一端。';
      else reading = '这两次回答指向不同端，可以回看环境或参与者有什么差别。';
      const label = v => v === 0 ? '居中' : poleNames[check.axis[v > 0 ? 0 : 1]];
      const a = full.items.indexOf(original) + 1;
      const b = full.items.indexOf(check) + 1;
      return '<li><h4>' + axisTitles[check.axis] + '</h4><p class="chosen"><span>作答对照</span>第 ' + a + ' 题指向' + label(left) + '，第 ' + b + ' 题指向' + label(right) + '。</p><p class="case-tip"><span>回看提示</span>' + reading + '</p></li>';
    }).join('');
    return section('相似情境的作答对照', '每道对照题都与前面的一题配对。这里先统一两题的计分方向，再比较它们指向哪一端。场景差异也会影响选择，这四对回答不用于计算信度、置信度或四维分数。', panel('查看四对回答', '4 对情境', rows));
  }
  function functionReport(selected, answers) {
    const {code, dimensions} = window.TypeScoring.score(selected.core, answers);
    const pair = typeProcesses[code];
    let intro = '你的组合包含持平维度，可以先读下列释义，再找贴近自己经历的例子。';
    if (pair && dimensions.some(d => d.near)) intro = '你的组合中至少一维两端分差很小，这里只给出八种理论释义，方便对照不同例子。';
    else if (pair) intro = '按类型动力学对 ' + code + ' 的理论归类，主导过程为 ' + pair[0] + '（' + functions[pair[0]][0] + '），辅助过程为 ' + pair[1] + '（' + functions[pair[1]][0] + '）。这两个名称来自类型对照表。';
    intro += ' 本问卷没有独立测量八种功能，下面的例子用于理解概念，不能给个人的功能强弱排位。';
    const rows = Object.entries(functions).map(([key, item]) => '<li><h4>' + key + ' · ' + item[0] + '</h4><p>' + item[1] + '</p></li>').join('');
    const links = '<p class="lead"><a href="https://www.myersbriggs.org/unique-features-of-myers-briggs/type-dynamics-processes/" target="_blank" rel="noopener noreferrer">基金会对八种功能的说明</a> · <a href="https://www.myersbriggs.org/unique-features-of-myers-briggs/type-dynamics-overview/" target="_blank" rel="noopener noreferrer">类型动力学对照表</a></p>';
    return section('八种心理功能的理论释义', intro, panel('查看八种功能', '理论参照', rows) + links);
  }
  function report(key, answers) {
    const selected = versions.get(key);
    if (!selected || !answers || typeof answers !== 'object') return '';
    if (!selected.items.every(item => Number.isInteger(answers[item.id]) && Math.abs(answers[item.id]) <= 2)) {
      return section('扩展解读', '完成这个版本的全部题目后，即可生成对应的扩展解读。', '');
    }
    const relation = key === 'full'
      ? '<p class="lead">这份旧版四维问卷含 80 道偏好题、8 道自我调节题和 4 道情境对照题。</p>'
      : '<p class="lead">本站原创四维完整版共 80 题，每个维度 20 题，20 个观察角度各 4 题。精简版使用前 40 题，每个维度 10 题，每个观察角度 2 题。两版分别保存和计分。四字母组合取每个维度得分较高的一端，两端持平时该位记 X。</p>';
    return facetReport(selected, answers) + (key === 'full' ? regulationReport(answers) + consistencyReport(answers) : '') + functionReport(selected, answers) + relation;
  }
  window.GeneralAssessment = {full, short, mbtiFull, report};
})();
