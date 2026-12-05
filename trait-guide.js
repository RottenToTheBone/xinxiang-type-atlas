(function () {
  'use strict';

  const order = ['O', 'C', 'E', 'A', 'N'];
  const original = 'https://doi.org/10.1016/j.jrp.2014.05.003';
  const keys = 'https://ipip.ori.org/30FacetNEO-PI-RItems.htm';
  const chinese = 'https://ipip.ori.org/Mandarin%20translation%20of%20IPIP-NEO-120.htm';
  const validation = 'https://ipip.ori.org/ChineseIPIP-120reliability.htm';
  const preference = 'https://www.myersbriggs.org/my-mbti-personality-type/the-mbti-preferences/';
  const comparison = 'https://doi.org/10.1111/j.1467-6494.1989.tb00759.x';
  const further = 'https://bigfive-test.com/zh-cn/articles/big_five_vs_mbti';

  const stories = {
    O: {
      english: 'Openness to Experience', question: '面对陌生的做法和想法，什么会引起你的兴趣？',
      setting: '同样是一个空闲下午',
      low: '选一条熟悉的散步路线，在常去的小店坐一会儿。熟悉的节奏本身就让人享受。',
      middle: '愿意去没看过的摄影展，却更想用熟悉的方式安排路线和用餐。对艺术的兴趣与对日常变化的偏好可以不同。',
      high: '看到一张实验戏剧的海报，很想看看陌生的形式，还会和朋友聊它想表达什么。',
      boundary: '喜欢抽象话题和解题能力是两件事。“对惯例与价值观的开放”只取样少数价值判断，还会受到文化背景影响。',
      contexts: [
        '想想上一次坐车发呆时，脑海里有没有自然出现某个故事。',
        '走进一个陌生空间时，你会不会特意停下来看看布置、声音或作品？',
        '回想一场让你印象深的谈话。你记住的是情绪如何变化，还是谈话中的其他细节？',
        '挑周末活动时，陌生活动和熟悉项目各在什么情况下吸引你？',
        '读到一个难懂的观点，你会想再找个例子推敲，还是倾向转去看别的内容？',
        '面对一项沿用很久的规定，哪些理由会让你倾向保留它，哪些会让你考虑改变？'
      ]
    },
    C: {
      english: 'Conscientiousness', question: '从答应一件事到把它做完，你通常怎样推进？',
      setting: '同样是要交一份共同整理的相册',
      low: '想起来时才整理几张，先用默认文件名，最后一晚再决定怎么交付。',
      middle: '把交付日期记得很牢，照片也如期交齐，不过自己的文件夹一直随手堆放。履约和整洁可以有不同表现。',
      high: '先约定交付时间，再分批整理、核对遗漏，留出时间检查别人能否打开文件。',
      boundary: '分数记录的是自述的做事习惯及完成任务的把握。看一个人实际完成了什么，还需要结合任务难度、可用时间和支持条件。',
      contexts: [
        '接到一件新任务时，你对自己能找到做法有多大把握？',
        '用过的耳机、充电器和钥匙通常怎样收起来？',
        '回想一次因意外很难履约的经历，你怎样处理已经答应的事？',
        '一项作业达到基本要求以后，你通常在什么时候愿意继续打磨？',
        '已经决定整理相册的那个晚上，你一般会按计划开始，还是留到再有空时？',
        '要发出一条会影响别人安排的信息，你通常会考虑哪些后果？'
      ]
    },
    E: {
      english: 'Extraversion', question: '交往、带头和热闹的活动，各给你怎样的体验？',
      setting: '同样是周末参加一场朋友聚会',
      low: '更愿意找一位熟人慢慢聊。大家开始热闹游戏时，也很享受在旁边安静坐一会儿。',
      middle: '有人问路时很乐意站出来带队，聚餐时却想选个小桌。带头倾向可以高，合群倾向可以低。',
      high: '很期待跟几桌朋友打招呼，也愿意带大家玩游戏；人多、活动接连不断的时候尤其有兴致。',
      boundary: '外向性涵盖交往、活动节奏和愉快体验。一个人能否把会主持好，还取决于准备、经验和具体场合。',
      contexts: [
        '在新社群里，你通常多快会主动和某个人熟悉起来？',
        '若能自由选择，你期待的是一桌多人聚会，还是和一两个人安静相处？',
        '小组需要有人定下一步时，你习惯先开口，还是让其他人先带头？',
        '不用赶进度的日子里，你会自然地排满活动，还是让行程有较长空当？',
        '有两种同样方便的活动时，你会被新鲜刺激的挑战吸引到什么程度？',
        '回看普通的一周，有多少时刻你会主动形容为高兴、畅快或充满乐趣？'
      ]
    },
    A: {
      english: 'Agreeableness', question: '遇到他人的请求或不同意见，你会怎样回应？',
      setting: '同样是有人在邻里群里借一件工具',
      low: '想先弄清归还时间，听到含糊的说法会直接质疑；如果双方有分歧，也愿意坚持自己的条件。',
      middle: '很愿意上门帮对方装好工具，同时仍希望把借用条件写清楚。助人的意愿和对陌生人的信任可以不同。',
      high: '容易先相信对方的需要，愿意腾出时间帮忙；即便要谈条件，也倾向温和地协调。',
      boundary: '一次拒绝可能源于安全或时间限制。信任、助人和应对冲突各有侧重，单个情境不足以评价一个人的品行。',
      contexts: [
        '陌生人向你解释迟到的原因时，你通常会带着怎样的初步判断？',
        '当利用信息差能使自己占便宜时，你平常会怎么做？',
        '朋友请你抽时间帮忙搬东西，你通常怎样回应？',
        '遇到排队争执，你最自然的反应是让分歧缓和，还是强硬回应？',
        '集体成果得到称赞时，你怎样谈起自己的贡献和长处？',
        '听到一个和你不相识的人遇到困难，你会留意对方的处境多久？'
      ]
    },
    N: {
      english: 'Neuroticism', question: '不确定、挫折和压力出现时，你会经历哪些反应？',
      setting: '同样是出发前突然接到列车晚点通知',
      low: '会有些不便，但比较容易稳住情绪，查一下替代车次就继续收拾东西。',
      middle: '等消息时反复担心，但同行人着急时并不容易被激怒。容易忧虑和容易发火是两种不同的反应。',
      high: '可能同时担心误了后面的约定，也觉得几件事压在一起很难应付；平复下来需要一些时间。',
      boundary: '“神经质”是人格研究里的维度名称。这里的担忧、低落和压力题描述自我报告的倾向，分数不能诊断焦虑症、抑郁症或其他疾病。',
      contexts: [
        '等待一项不确定的消息时，担忧通常会占据你多少注意力？',
        '遇到别人反复插话时，你的恼怒通常来得有多快？',
        '回看一段平常日子，你多久会觉得心情沉下去或对自己不满意？',
        '被点名在陌生人面前说几句时，你一般感到自在还是拘谨？',
        '当眼前的诱惑和原来的打算发生冲突时，你平常会怎样应对？',
        '几件急事一道出现时，你的感受和只有一件急事时有什么变化？'
      ]
    }
  };

  function domain(code) {
    return window.BigFive.domains.find(entry => entry.id === code);
  }

  function ref(url, label) {
    return '<a href="' + url + '">' + label + '<span aria-hidden="true"> ↗</span></a>';
  }

  function guideSources() {
    return '<aside class="tl-sources" aria-label="资料来源"><p>维度与分面采用 IPIP-NEO-120。中文说明、生活例子和回想问题由本站编写。</p><div>' +
      ref(keys, 'IPIP 分面与计分键') + ref(chinese, '普通话版原题') + ref(original, 'Johnson 原论文') + '</div></aside>';
  }

  function paths(links) {
    return '<div class="tl-paths">' + links.map(([url, label]) =>
      '<a href="' + url + '">' + label + '<span aria-hidden="true"> →</span></a>').join('') + '</div>';
  }

  function list() {
    const rows = order.map(code => {
      const item = stories[code];
      return '<li><a class="tl-domain" href="#big-five-atlas/' + code + '"><strong class="tl-initial" lang="en">' + code +
        '</strong><span class="tl-name"><b>' + domain(code).name + '</b><small lang="en">' + item.english +
        '</small></span><span class="tl-question">' + item.question + '</span><span class="tl-arrow" aria-hidden="true">→</span></a></li>';
    }).join('');
    return '<section class="trait-library"><header class="tl-hero"><div><h1>大五人格图鉴</h1><p>五项特质分别计分，每一项还可以拆开看六个分面。选一个你感兴趣的维度，从熟悉的生活情境读起。</p></div>' +
      '<div class="tl-scale-box"><h2>怎样读 1–5 分</h2><div class="tl-number-line" aria-hidden="true"><b>1</b><b>3</b><b>5</b></div>' +
      '<p>越靠近 5，按计分方向整理后的特质描述越符合本次作答。3 是量尺中点，读分时还要看各个分面。</p></div></header>' +
      '<ul class="tl-domains" aria-label="大五人格的五个维度">' + rows + '</ul>' +
      paths([['#test/big-five', '做大五人格测评'], ['#learn', '大五与 MBTI 怎么选']]) + guideSources() + '</section>';
  }

  function facet(code, index) {
    const id = code + (index + 1);
    const [name, high, low] = window.BigFive.facets[id];
    return '<details class="tl-facet" data-facet="' + id + '"' + (index === 0 ? ' open' : '') + '><summary><span lang="en">' +
      id + '</span><b>' + name + '</b></summary><div class="tl-facet-body"><div class="tl-ends"><p><b>较低一侧</b>' +
      low + '。</p><p><b>较高一侧</b>' + high + '。</p></div><p class="tl-recall">' + stories[code].contexts[index] + '</p></div></details>';
  }

  function detail(input) {
    const code = typeof input === 'string' ? input.toUpperCase() : '';
    if (!order.includes(code)) return list();
    const item = stories[code];
    const model = domain(code);
    const heading = model.name.replace(/（[^）]+）$/, '<span class="tl-domain-note">$&</span>');
    const panels = [['较低一侧', item.low], ['中间的一种组合', item.middle], ['较高一侧', item.high]].map(([label, value]) =>
      '<div><h3>' + label + '</h3><p>' + value + '</p></div>').join('');
    return '<article class="trait-library tl-detail"><a class="tl-back" href="#big-five-atlas">← 大五人格图鉴</a>' +
      '<header class="tl-detail-head"><span class="tl-monogram" aria-hidden="true">' + code + '</span><div><span class="tl-en" lang="en">' +
      item.english + '</span><h1>' + heading + '</h1><p>' + model.description + '</p></div></header>' +
      '<section class="tl-block"><h2>' + item.setting + '</h2><p class="tl-intro">下面三种情况帮助理解这一维度。单次行为可能有多种原因，可以用自己的经历对照。</p>' +
      '<div class="tl-scenarios">' + panels + '</div></section><section class="tl-block tl-facets"><div><h2>六个分面</h2>' +
      '<p class="tl-intro">每个分面由 4 道题计分。展开看两侧各在描述什么，再回想一个自己的例子。</p></div><div class="tl-facet-list">' +
      item.contexts.map((_, index) => facet(code, index)).join('') + '</div></section>' +
      '<aside class="tl-boundary"><h2>读这项分数时</h2><p>' + item.boundary + '</p></aside>' +
      paths([['#test/big-five', '做大五人格测评'], ['#big-five-atlas', '浏览其他维度'], ['#learn', '比较大五与 MBTI']]) +
      guideSources() + '</article>';
  }

  function article() {
    return '<article class="trait-library tl-article"><a class="tl-back" href="#big-five-atlas">← 大五人格图鉴</a>' +
      '<header class="tl-article-head"><h1>大五与 MBTI，<br>该选哪一种？</h1><p>想知道自己在社交、做事和面对压力时各有哪些倾向，先选大五。想和朋友聊聊怎样获取信息、做取舍，用四维偏好更容易开始。决定之前，值得看看两份报告各自保留了什么。</p></header>' +
      '<div class="tl-article-layout"><div class="tl-prose"><section><h2>同一个人，可以既爱带队又怕热闹</h2>' +
      '<p>小岑喜欢带两三个朋友一起出游。需要有人说清路线时，她很愿意开口；换成几十人的聚会，她宁愿早点回家。在一份示例大五报告里，她的外向性可以是 3.50，其中“带头倾向”是 4.50，“合群倾向”是 2.00。维度均分概括了六个分面，分开看才容易认出她熟悉的生活。</p>' +
      '<p>换用四维偏好，可以接着问小岑：路线出了变化时，你更喜欢边和朋友聊边理清，还是先给自己几分钟想一想？这个问题关心 E/I 的偏好。她乐意带路这件事，还不足以替她选一个字母。</p></section>' +
      '<section><h2>均分 3.00 和字母 X，各在说什么？</h2>' +
      '<p>大五把每题按计分方向记为 1–5 分。一个分面的四道题，如果分别记成 2、4、2、4，均分是 3.00；四题都记 3，均分也一样。前者各题对同一特质方向的支持有高有低，后者每题都居中。面对中间分数，回看题目往往比起一个新的标签更有收获。</p>' +
      '<p>百分位需要与明确的参照人群比较。本站大五报告显示均分，所以 3.50/5 不能读成“超过 70% 的人”。两个维度碰巧同分，只表示题目平均分相同。</p>' +
      '<p>本站原创四维问卷则分别累加两端的支持分。例如 E 与 I 各得 8 分，会显示 X，表示该维度本次平分。如果变成 9 比 8，就会暂写 E。只差一分的字母宜和分差一起读。X 是本站的平分标记。</p></section>' +
      '<section><h2>问“更准确”，要看依据和用途</h2>' +
      '<p>Johnson 在 2014 年研究了 IPIP-NEO-120，考察题目是否一致、与较长问卷的结果有多接近，也检验了自评与熟人评价的联系。本站大五沿用 IPIP 收录的普通话题本和原计分键；中文研究中，不同分面的内部一致性有所差异。想细看特质及其程度，大五有这些可查的依据。' +
      ' ' + ref(original, '原量表研究') + ' ' + ref(validation, '普通话译本数据') + '</p>' +
      '<p>四字母便于讨论偏好，例如怎样准备会议、怎样交换意见。McCrae 和 Costa 在 1989 年直接比较过两套量表：在他们的样本中，四个 MBTI 指标与大五中四个维度的某些方面有关，但数据没有支持人群沿四组偏好天然分成界限清楚的类型。本站四维题目为原创自测，相关研究使用的是论文列明的量表。 ' +
      ref(comparison, '两套模型的直接比较') + ' ' + ref(preference, '基金会的偏好定义') + '</p></section>' +
      '<section><h2>为什么不能把 INFP 换成五项分数？</h2>' +
      '<p>相关性描述的是一组人中两项指标怎样一起变化。只知道小岑的四个字母，无法还原她对 120 句话的回答。例如，大五的 N 表示 Neuroticism，关心担忧和压力反应；四维里的 N 表示 iNtuition，关心获取信息时对联系和可能性的偏好。同一个字母在两个模型中指的是不同概念。</p>' +
      '<p>如果小岑想知道自己在压力下会怎样反应，可以直接查看大五相应分面；如果她和朋友想改善讨论方式，可以试着约定：“先各想五分钟，再一起聊。”两份报告都可以拿生活经验来检验。</p></section></div>' +
      '<aside class="tl-choose"><h2>根据目的选择</h2><div><h3>想看细微差异</h3><p>从五项连续分数入手，再看 30 个具体分面。</p><a href="#test/big-five">做大五人格测评 →</a></div>' +
      '<div><h3>想讨论四种偏好</h3><p>用日常选择观察自己的四个字母，同时保留平分和接近的维度。</p><a href="#test/mbti-full">做四维偏好完整版 →</a></div>' +
      '<div><h3>想先看看例子</h3><p>可以直接浏览图鉴，比较哪段描述贴近自己的经历。</p><a href="#atlas">读 16 型人格图鉴 →</a><a href="#big-five-atlas">读大五人格图鉴 →</a></div></aside></div>' +
      '<aside class="tl-sources" aria-label="延伸阅读"><h2>延伸阅读</h2><p>小岑及上述分数是为解释读法而写的假设案例。另一篇讨论两种测评用途的中文文章可供对照。</p><div>' +
      ref(further, 'Big Five 编辑团队 · 大五人格与 MBTI') + ref(chinese, '普通话版 IPIP-NEO-120') + '</div></aside></article>';
  }

  window.TraitGuide = { list, detail, article };
})();
