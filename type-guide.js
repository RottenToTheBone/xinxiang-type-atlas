(function () {
  'use strict';

  const axes = [
    { letters: 'EI', label: '精力方向' },
    { letters: 'SN', label: '获取信息' },
    { letters: 'TF', label: '判断依据' },
    { letters: 'JP', label: '行动安排' }
  ];

  const groups = [
    ['ST', ['ISTJ', 'ISTP', 'ESTJ', 'ESTP']],
    ['SF', ['ISFJ', 'ISFP', 'ESFJ', 'ESFP']],
    ['NF', ['INFJ', 'INFP', 'ENFJ', 'ENFP']],
    ['NT', ['INTJ', 'INTP', 'ENTJ', 'ENTP']]
  ];

  const examples = {
    ISTJ: {
      setting: '和邻居交接活动室钥匙',
      scene: '交接时，你可能先翻出上次的登记，问清“现在一共有几把，周末谁来拿？”等双方把数量和时间对上，再发出一条简短的交接记录。',
      overlook: '旧记录能让交接变快，也可能把已经改变的条件一起带进新安排。例如，新来的邻居周末根本进不了大楼。',
      neighbor: 'ISTP', compare: '如果少了一把钥匙，ISTP 可能想先到现场试着找，ISTJ 可能想先核清交接经过。'
    },
    ISTP: {
      setting: '视频通话总有回声',
      scene: '通话里有人同时提了三个原因，你可能会说：“先请一个人戴上耳机，再说一句，我们听听。”一次改一个条件，往往比同时讨论几个猜想更容易让你判断。',
      overlook: '你知道这一步只是排查，对方却可能以为问题出在自己身上。一句“我在排除原因”能让对方更愿意配合。',
      neighbor: 'ISTJ', compare: '同样遇到故障，ISTJ 可能先查上次的记录，ISTP 可能先做一次能撤回的小改动。'
    },
    ESTJ: {
      setting: '大家合办一次旧物交换',
      scene: '群里已经说了好几个地点，你可能请大家先报可用时段、桌子数量和能否避雨。能把地点放到同一组条件下比较，你就容易说清为什么选其中一个。',
      overlook: '条件列得很清楚时，大家容易默认它们已经谈妥。对有人来说，推轮椅能否进门或许比桌子数量更关键。',
      neighbor: 'ESFJ', compare: '同样要定场地，ESFJ 可能先问谁用起来方便，ESTJ 可能先和大家对齐筛选标准。'
    },
    ESTP: {
      setting: '朋友聚餐，原订的店临时停业',
      scene: '有人还在群里找攻略，你可能已经问附近两家店还有没有桌，并把实际等待时间告诉大家。新情况一出现，你就有了下一轮讨论的依据。',
      overlook: '最近、最快的选项很容易先进入视野。没出声的人或许有饮食限制，现场气氛又让他们来不及说明。',
      neighbor: 'ENTP', compare: '碰到临时变化，ENTP 可能先重新设想聚会可以怎么过，ESTP 可能先确认眼下有什么能用。'
    },
    ISFJ: {
      setting: '给恢复训练的朋友安排一次散步',
      scene: '你还记得对方上次走了一段就想坐下，于是先挑出两条中途有座椅的路，再私下问一句：“今天走哪条舒服？”把一个细节放进安排里，是你表达关心的一种方式。',
      overlook: '记得对方过去的需要很贴心，但对方现在可能已经愿意尝试长路线。留出改口的空间，会让照应更贴近当下。',
      neighbor: 'ISFP', compare: '约好散步时，ISFP 可能想先走一段感受节奏，ISFJ 可能喜欢提前把休息点安排好。'
    },
    ISFP: {
      setting: '和朋友挑一张聚会合照',
      scene: '你可能先安静看一遍照片，再指着一张说：“这张有人笑到闭上眼，但最像那天的气氛。”你会留意照片具体传达了什么，也在意当事人是否喜欢。',
      overlook: '一个画面对你的意义，别人未必能从选择本身看出来。多说一句你注意到的瞬间，常能让讨论从“好不好看”往前一步。',
      neighbor: 'INFP', compare: '面对同一张照片，INFP 可能先想到它象征了什么，ISFP 可能从某个真实的表情讲起。'
    },
    ESFJ: {
      setting: '朋友们为一场聚餐定时间',
      scene: '听说有人要接孩子、有人晚班下班，你可能分别问清他们最早能几点到，再向群里提一个大家都能接上的时间。安排确定了，你也更好照应后来加入的人。',
      overlook: '最先得到几声“可以”时，仍有人可能担心扫兴。让人能够私下说出难处，也能补齐公开讨论漏掉的信息。',
      neighbor: 'ESTJ', compare: '同样要确定行程，ESTJ 可能从时间和条件谈起，ESFJ 可能从每个人怎么配合谈起。'
    },
    ESFP: {
      setting: '一起逛展，有人渐渐掉队',
      scene: '你可能停下来跟对方聊一句：“要不要在这张作品前坐一会儿？”看到大家重新有了兴趣，你也愿意把原本计划看的下一间展厅留到以后。',
      overlook: '能在现场发出信号的人，比较容易被注意到。走在队伍另一头的人，可能也对刚刚错过的展品感兴趣。',
      neighbor: 'ESFJ', compare: '同样希望大家逛得舒服，ESFJ 可能提前确认要看的展厅，ESFP 可能喜欢现场看着大家的状态调整。'
    },
    INFJ: {
      setting: '朋友几次提到搬家的念头',
      scene: '对方说了通勤、租金和周末的疲惫，你听完也许先沉默片刻，再试探地问：“你最想找回的，是不是一天里能由自己支配的那段时间？”',
      overlook: '一个能串起许多线索的解释，很容易让人觉得已经懂了。朋友也许只是这周睡得少，最后还是要听听他自己的说法。',
      neighbor: 'INFP', compare: '听完几条线索，INFP 可能先让不同愿望各自展开，INFJ 可能想先确认它们是否指向一个共同主题。'
    },
    INFP: {
      setting: '为读书会挑选下一期的书',
      scene: '几本书都合适，你也许会先记下各自让你触动的一句话，再把其中一个念头带到群里：“如果读这本，我们可以聊聊什么时候改变过主意。”',
      overlook: '某个选题为什么值得留下，你心里可能已经想了许多，对别人却还是一个书名。讲出触动你的那个片段，会更容易邀请别人加入。',
      neighbor: 'INFJ', compare: '面对好几个有意义的选题，INFJ 可能先找贯穿它们的主题，INFP 可能想让其中不同的个人意义多保留一阵。'
    },
    ENFJ: {
      setting: '讨论社群活动要热闹还是安静',
      scene: '一方想办游戏，另一方想留时间熟悉彼此。你可能会请双方回想上次最自在的时刻，再提议把“新来的人也能加入对话”写成共同目标。',
      overlook: '大家都赞成一句共同目标，还可能在具体做法上想得很不一样。让每方各举一个现场例子，更容易看见分歧。',
      neighbor: 'ENFP', compare: '听到许多愿望时，ENFP 可能再发散出几种活动形式，ENFJ 可能先邀请大家定一个都认同的方向。'
    },
    ENFP: {
      setting: '为朋友准备一份告别礼物',
      scene: '听到有人提起那次错过末班车的经历，你可能接着想到录一段语音、画一张小地图，或请每个人讲一个共同记忆。边聊边发现什么对朋友有意义，是你可能享受的部分。',
      overlook: '你提出的几个点子也许都还在试想，旁人却以为全部都要落实。点明哪一个值得先试，能让热情有具体的去处。',
      neighbor: 'ENTP', compare: '同样在讨论新点子，ENTP 可能先比较哪种构想经得起推敲，ENFP 可能先追问哪个最有个人意义。'
    },
    INTJ: {
      setting: '排练每周都比约定时间晚开始',
      scene: '你可能先把几周的经过排在一起，注意到每次都卡在同一段准备工作上。开口时，你会想说清楚：“如果问题出在这段交接，下周能不能提前试一次？”',
      overlook: '你已经在心里把线索串好了，听众却可能只听见一个结论。如果大家对原因还没有共识，选一条关键线索说出来会更容易讨论。',
      neighbor: 'INTP', compare: '面对两个说得通的解释，INTP 可能继续找能区分它们的例子，INTJ 可能先选一个能验证方向的下一步。'
    },
    INTP: {
      setting: '一起商量“迟到”到底从何时算起',
      scene: '有人提议按进门时间算，你也许会问：“人已经到了，但活动还没开始，这种情况也算吗？”对你来说，边界清楚了，规则才容易用到下一次。',
      overlook: '追问是在检验定义，但旁人也许正等一个今天就能用的处理办法。先给出暂时可用的说法，会为后续讨论留出空间。',
      neighbor: 'INTJ', compare: '遇到规则漏洞，INTJ 可能先定出修订路线，INTP 可能想再找一种边界情形检验解释。'
    },
    ENTJ: {
      setting: '几个人想一起办一场社区放映',
      scene: '大家同时聊片单、场地和海报时，你可能问：“哪一项没确定，后面两项就都动不了？”弄清先后关系后，你会比较容易提出一条可以立即推进的路线。',
      overlook: '你说的优先顺序可能只是便于推进，伙伴却可能听成“其余想法都不重要”。说明取舍的理由，也给大家一个指出遗漏条件的机会。',
      neighbor: 'ENTP', compare: '同样在探索办活动的办法，ENTP 可能想多比较几种构想，ENTJ 可能更早把最关键的一项定下来。'
    },
    ENTP: {
      setting: '朋友们在猜播客收听量为何变化',
      scene: '有人把原因归给标题，你可能接一句：“如果是发布时间呢？上次换标题却没换时段的那期怎么样？”把两个假设放在一起讨论，有助于你发现还缺什么信息。',
      overlook: '你在试一个相反的说法，对方却可能听成自己的想法被否定。先指出你认同的部分，双方会更容易继续推敲。',
      neighbor: 'ENTJ', compare: '已有几个合理假设时，ENTJ 可能想选一条路线开始验证，ENTP 可能想先找出区分这些假设的条件。'
    }
  };

  function sourceNote() {
    return '<aside class="tg-sources" aria-label="阅读说明和理论来源"><p>每个人都能运用四组偏好的两端。类型框架参考 Myers &amp; Briggs Foundation，中文标题、场景和练习由本站原创，供自我观察。</p>' +
      '<div><a href="https://www.myersbriggs.org/my-mbti-personality-type/the-mbti-preferences/">四组偏好的定义<span aria-hidden="true"> ↗</span></a>' +
      '<a href="https://www.myersbriggs.org/my-mbti-personality-type/the-16-mbti-personality-types/">基金会的十六型简介<span aria-hidden="true"> ↗</span></a></div></aside>';
  }

  function list() {
    const profiles = window.TYPE_PROFILES;
    const poles = window.TYPE_POLES;
    const sections = groups.map(([pair, codes]) => {
      const header = '<h2 class="tg-band-title" id="tg-' + pair + '"><span lang="en">' + pair +
        '</span>' + poles[pair[0]].label + '与' + poles[pair[1]].label + '</h2>';
      const cards = codes.map(code => '<li><a class="tg-card" href="#atlas/' + code +
        '"><span class="tg-card-line"><strong lang="en">' + code + '</strong><img class="tg-card-art" src="atlas-art/' + code + '.webp" width="256" height="256" alt="" loading="lazy" decoding="async"></span>' +
        '<span class="tg-card-title">' + profiles[code].title + '</span></a></li>').join('');
      return '<section class="tg-band" aria-labelledby="tg-' + pair + '">' + header + '<ul class="tg-grid">' + cards + '</ul></section>';
    }).join('');
    const legend = axes.map(axis => '<li><span>' + axis.label + '</span><b>' +
      axis.letters.split('').map(letter => '<em lang="en">' + letter + '</em>' + poles[letter].label).join('<i aria-hidden="true"> / </i>') +
      '</b></li>').join('');
    return '<section class="type-guide tg-index"><header class="tg-index-head"><div><h1>16 型人格图鉴</h1>' +
      '<p>每个类型由四个偏好字母组成。找到你想了解的组合，看看它在一次日常对话里可能是什么样子。</p></div>' +
      '<ul class="tg-legend" aria-label="四组偏好及字母含义">' + legend + '</ul></header>' +
      '<div class="tg-catalog">' + sections + '</div>' + sourceNote() + '</section>';
  }

  function detail(input) {
    const code = typeof input === 'string' ? input.toUpperCase() : '';
    if (!Object.prototype.hasOwnProperty.call(examples, code)) return list();
    const profile = window.TYPE_PROFILES[code];
    const example = examples[code];
    const poles = window.TYPE_POLES;
    const letterRows = axes.map((axis, i) => '<li><span class="tg-letter" lang="en">' + code[i] +
      '</span><div><small>' + axis.label + '</small><b>' + poles[code[i]].label +
      '</b><p>' + poles[code[i]].meaning + '</p></div></li>').join('');
    const difference = axes.find((axis, i) => code[i] !== example.neighbor[i]);
    return '<section class="type-guide tg-detail"><a class="tg-back" href="#atlas"><span aria-hidden="true">←</span> 全部 16 型</a>' +
      '<header class="tg-profile-head"><h1><strong lang="en">' + code + '</strong><span>' + profile.title +
      '</span></h1><img class="tg-profile-art" src="atlas-art/' + code + '.webp" width="256" height="256" alt="" decoding="async"><p>' + profile.description + '</p></header>' +
      '<div class="tg-body"><section class="tg-poles"><h2>四个字母怎么读</h2><ul>' + letterRows +
      '</ul></section><div class="tg-story"><section class="tg-scene"><h2>沟通场景</h2><h3>' + example.setting +
      '</h3><p>' + example.scene + '</p></section><section class="tg-reading"><h2>容易忽略之处</h2><p>' + example.overlook +
      '</p></section><section class="tg-reading"><h2>可以试试</h2><p>' + profile.prompt + '</p></section></div></div>' +
      '<section class="tg-compare"><div><h2>相差一个字母的类型</h2><p>看看“' + difference.label + '”的差别。' + example.compare +
      '</p></div><a href="#atlas/' + example.neighbor + '"><strong lang="en">' + example.neighbor +
      '</strong><span class="tg-arrow" aria-hidden="true">→</span></a></section>' + sourceNote() + '</section>';
  }

  window.TypeGuide = { list, detail };
})();
