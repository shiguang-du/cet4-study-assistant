/*
 * 校园四级备考助手 - 静态数据层
 * ------------------------------------------------------------
 * 本文件只负责“数据”，不处理页面逻辑。
 * 这样做的好处：
 * 1. 答辩时可以把“数据”和“交互逻辑”分开讲解；
 * 2. 后续如果要增加单词、模板或练习题，只需要修改这里；
 * 3. 所有内容都是纯 JavaScript 对象，无需数据库或后端接口。
 */
window.CET4_DATA = (function () {
  'use strict';

  /** 左侧导航与页面标题配置 */
  const navigation = [
    { id: 'home', label: '学习总览', title: '学习总览', icon: 'home' },
    { id: 'vocabulary', label: '词汇背诵', title: '词汇背诵', icon: 'book' },
    { id: 'match', label: '单词对对碰', title: '单词对对碰', icon: 'game' },
    { id: 'dictation', label: '单词默写', title: '单词默写', icon: 'keyboard' },
    { id: 'writing', label: '作文模板', title: '作文模板', icon: 'pen' },
    { id: 'translation', label: '翻译练习', title: '翻译练习', icon: 'translate' },
    { id: 'notes', label: '我的笔记', title: '我的笔记', icon: 'note' }
  ];

  /** 首页功能卡片配置 */
  const featureCards = [
    {
      title: '高频词汇',
      desc: '按分类筛选四级常考词，一键显示或隐藏中文释义。',
      icon: 'book',
      tone: 'tone-indigo',
      target: 'vocabulary'
    },
    {
      title: '单词对对碰',
      desc: '翻牌配对英文与释义，在轻松游戏里记住单词。',
      icon: 'game',
      tone: 'tone-mint',
      target: 'match'
    },
    {
      title: '单词默写',
      desc: '中英互译动手写，即时判分并记录正确率。',
      icon: 'keyboard',
      tone: 'tone-rose',
      target: 'dictation'
    },
    {
      title: '作文模板',
      desc: '覆盖观点、现象、书信等场景，点击即可复制模板。',
      icon: 'pen',
      tone: 'tone-amber',
      target: 'writing'
    },
    {
      title: '翻译练习',
      desc: '中英逐句对照，先写再看参考，积累常用表达。',
      icon: 'translate',
      tone: 'tone-mint',
      target: 'translation'
    },
    {
      title: '本地笔记',
      desc: '随手记录易错点和万能句型，数据保存在浏览器中。',
      icon: 'note',
      tone: 'tone-rose',
      target: 'notes'
    }
  ];

  /** 词汇分类（第一个为“全部”） */
  const wordCategories = ['全部', '核心动词', '高频名词', '常用形容词', '其他常考'];

  /**
   * 四级高频词汇
   * word: 英文单词；phonetic: 音标；pos: 词性；meaning: 中文释义；
   * example / exampleCn: 例句与译文；category: 便于筛选的分类。
   */
  const words = [
    {
      word: 'abandon', phonetic: '/əˈbændən/', pos: 'v.', category: '核心动词',
      meaning: '放弃；抛弃', example: 'They had to abandon the plan because of the heavy rain.',
      exampleCn: '因为大雨，他们不得不放弃这个计划。'
    },
    {
      word: 'accomplish', phonetic: '/əˈkʌmplɪʃ/', pos: 'v.', category: '核心动词',
      meaning: '完成；实现', example: 'We accomplished the task ahead of schedule.',
      exampleCn: '我们提前完成了任务。'
    },
    {
      word: 'accumulate', phonetic: '/əˈkjuːmjuleɪt/', pos: 'v.', category: '核心动词',
      meaning: '积累；积聚', example: 'Reading every day helps you accumulate knowledge.',
      exampleCn: '每天阅读有助于积累知识。'
    },
    {
      word: 'adapt', phonetic: '/əˈdæpt/', pos: 'v.', category: '核心动词',
      meaning: '适应；改编', example: 'It takes time to adapt to a new environment.',
      exampleCn: '适应新环境需要时间。'
    },
    {
      word: 'adjust', phonetic: '/əˈdʒʌst/', pos: 'v.', category: '核心动词',
      meaning: '调整；调节', example: 'You can adjust the seat to a comfortable position.',
      exampleCn: '你可以把座椅调到舒适的位置。'
    },
    {
      word: 'adopt', phonetic: '/əˈdɒpt/', pos: 'v.', category: '核心动词',
      meaning: '采用；收养', example: 'The school adopted a new way of teaching.',
      exampleCn: '学校采用了一种新的教学方式。'
    },
    {
      word: 'affect', phonetic: '/əˈfekt/', pos: 'v.', category: '核心动词',
      meaning: '影响', example: 'Sleep quality affects our daily performance.',
      exampleCn: '睡眠质量影响我们的日常表现。'
    },
    {
      word: 'afford', phonetic: '/əˈfɔːd/', pos: 'v.', category: '核心动词',
      meaning: '负担得起', example: 'Many students cannot afford an expensive trip.',
      exampleCn: '许多学生负担不起昂贵的旅行。'
    },
    {
      word: 'anticipate', phonetic: '/ænˈtɪsɪpeɪt/', pos: 'v.', category: '核心动词',
      meaning: '预期；预料', example: 'We anticipate a bright future for this technology.',
      exampleCn: '我们预期这项技术有光明的未来。'
    },
    {
      word: 'appreciate', phonetic: '/əˈpriːʃieɪt/', pos: 'v.', category: '核心动词',
      meaning: '欣赏；感激', example: 'I really appreciate your help with my English.',
      exampleCn: '非常感谢你在英语上对我的帮助。'
    },
    {
      word: 'approach', phonetic: '/əˈprəʊtʃ/', pos: 'n. / v.', category: '核心动词',
      meaning: '方法；接近', example: 'A positive approach can solve many problems.',
      exampleCn: '积极的方法能解决很多问题。'
    },
    {
      word: 'assume', phonetic: '/əˈsjuːm/', pos: 'v.', category: '核心动词',
      meaning: '假定；承担', example: 'Do not assume that everyone agrees with you.',
      exampleCn: '不要假定每个人都同意你的看法。'
    },
    {
      word: 'ability', phonetic: '/əˈbɪləti/', pos: 'n.', category: '高频名词',
      meaning: '能力；才能', example: 'Her ability to learn quickly impressed the teacher.',
      exampleCn: '她快速学习的能力给老师留下了深刻印象。'
    },
    {
      word: 'attitude', phonetic: '/ˈætɪtjuːd/', pos: 'n.', category: '高频名词',
      meaning: '态度；看法', example: 'A positive attitude is important for learning.',
      exampleCn: '积极的态度对学习很重要。'
    },
    {
      word: 'campus', phonetic: '/ˈkæmpəs/', pos: 'n.', category: '高频名词',
      meaning: '校园', example: 'Our campus becomes lively in the morning.',
      exampleCn: '早晨，我们的校园变得生机勃勃。'
    },
    {
      word: 'challenge', phonetic: '/ˈtʃælɪndʒ/', pos: 'n. / v.', category: '高频名词',
      meaning: '挑战；向……挑战', example: 'Learning a language is a challenge but also a pleasure.',
      exampleCn: '学语言是一种挑战，也是一种乐趣。'
    },
    {
      word: 'environment', phonetic: '/ɪnˈvaɪrənmənt/', pos: 'n.', category: '高频名词',
      meaning: '环境', example: 'We should protect the environment in daily life.',
      exampleCn: '我们应该在日常生活中保护环境。'
    },
    {
      word: 'opportunity', phonetic: '/ˌɒpəˈtjuːnəti/', pos: 'n.', category: '高频名词',
      meaning: '机会', example: 'The competition is a good opportunity to practise English.',
      exampleCn: '这次比赛是练习英语的好机会。'
    },
    {
      word: 'accurate', phonetic: '/ˈækjərət/', pos: 'adj.', category: '常用形容词',
      meaning: '准确的；精确的', example: 'The report gives an accurate description of the event.',
      exampleCn: '这份报告准确描述了该事件。'
    },
    {
      word: 'adequate', phonetic: '/ˈædɪkwət/', pos: 'adj.', category: '常用形容词',
      meaning: '足够的；适当的', example: 'Adequate sleep is necessary for good health.',
      exampleCn: '充足的睡眠对健康是必要的。'
    },
    {
      word: 'ambiguous', phonetic: '/æmˈbɪɡjuəs/', pos: 'adj.', category: '常用形容词',
      meaning: '模棱两可的', example: 'His answer was ambiguous, so we asked again.',
      exampleCn: '他的回答很含糊，于是我们又问了一遍。'
    },
    {
      word: 'anxious', phonetic: '/ˈæŋkʃəs/', pos: 'adj.', category: '常用形容词',
      meaning: '焦虑的；渴望的', example: 'She felt anxious before the final exam.',
      exampleCn: '期末考试前她感到很焦虑。'
    },
    {
      word: 'apparent', phonetic: '/əˈpærənt/', pos: 'adj.', category: '常用形容词',
      meaning: '明显的；表面上的', example: 'It is apparent that he has made progress.',
      exampleCn: '很明显，他已经取得了进步。'
    },
    {
      word: 'appropriate', phonetic: '/əˈprəʊpriət/', pos: 'adj.', category: '常用形容词',
      meaning: '适当的；合适的', example: 'Please choose an appropriate time for the meeting.',
      exampleCn: '请选择一个合适的时间开会。'
    },
    {
      word: 'available', phonetic: '/əˈveɪləbl/', pos: 'adj.', category: '常用形容词',
      meaning: '可获得的；有空的', example: 'The library is available to all students.',
      exampleCn: '图书馆向所有学生开放。'
    },
    {
      word: 'essential', phonetic: '/ɪˈsenʃl/', pos: 'adj.', category: '常用形容词',
      meaning: '必要的；本质的', example: 'Teamwork is essential to this project.',
      exampleCn: '团队合作对这个项目至关重要。'
    },
    {
      word: 'alternative', phonetic: '/ɔːlˈtɜːnətɪv/', pos: 'n. / adj.', category: '其他常考',
      meaning: '替代方案；可替代的', example: 'Walking is a healthy alternative to taking a bus.',
      exampleCn: '步行是乘公交的一种健康替代方式。'
    },
    {
      word: 'annual', phonetic: '/ˈænjuəl/', pos: 'adj.', category: '其他常考',
      meaning: '一年一次的；年度的', example: 'The annual meeting will be held next Friday.',
      exampleCn: '年会将于下周五举行。'
    },
    {
      word: 'convenient', phonetic: '/kənˈviːniənt/', pos: 'adj.', category: '其他常考',
      meaning: '方便的；便利的', example: 'Online payment is convenient for most people.',
      exampleCn: '在线支付对大多数人来说很方便。'
    },
    {
      word: 'significant', phonetic: '/sɪɡˈnɪfɪkənt/', pos: 'adj.', category: '其他常考',
      meaning: '重要的；显著的', example: 'There has been a significant change in our plan.',
      exampleCn: '我们的计划发生了重大变化。'
    },

    /* ---- 以下为扩展的四级高频词汇，保持与上方一致的字段结构 ---- */

    /* 核心动词 */
    { word: 'achieve', phonetic: '/əˈtʃiːv/', pos: 'v.', category: '核心动词', meaning: '实现；达到', example: 'We can achieve our goal through hard work.', exampleCn: '通过努力我们能够实现目标。' },
    { word: 'acquire', phonetic: '/əˈkwaɪə(r)/', pos: 'v.', category: '核心动词', meaning: '获得；学到', example: 'She acquired a good knowledge of English.', exampleCn: '她掌握了良好的英语知识。' },
    { word: 'address', phonetic: '/əˈdres/', pos: 'v.', category: '核心动词', meaning: '处理；向……讲话', example: 'We must address this problem immediately.', exampleCn: '我们必须立即处理这个问题。' },
    { word: 'admit', phonetic: '/ədˈmɪt/', pos: 'v.', category: '核心动词', meaning: '承认；准许进入', example: 'He admitted that he had made a mistake.', exampleCn: '他承认自己犯了错误。' },
    { word: 'apply', phonetic: '/əˈplaɪ/', pos: 'v.', category: '核心动词', meaning: '申请；应用', example: 'I want to apply for this scholarship.', exampleCn: '我想申请这份奖学金。' },
    { word: 'argue', phonetic: '/ˈɑːɡjuː/', pos: 'v.', category: '核心动词', meaning: '争论；主张', example: 'They argued about the best way to learn.', exampleCn: '他们就最佳学习方法争论起来。' },
    { word: 'arise', phonetic: '/əˈraɪz/', pos: 'v.', category: '核心动词', meaning: '出现；产生', example: 'New problems may arise during the project.', exampleCn: '项目期间可能出现新问题。' },
    { word: 'arrange', phonetic: '/əˈreɪndʒ/', pos: 'v.', category: '核心动词', meaning: '安排；整理', example: 'I will arrange a meeting for next week.', exampleCn: '我会安排下周的会议。' },
    { word: 'attempt', phonetic: '/əˈtempt/', pos: 'v. / n.', category: '核心动词', meaning: '尝试；努力', example: 'She attempted to finish the task alone.', exampleCn: '她试图独自完成任务。' },
    { word: 'attend', phonetic: '/əˈtend/', pos: 'v.', category: '核心动词', meaning: '参加；出席', example: 'All students must attend the lecture.', exampleCn: '所有学生都必须参加讲座。' },
    { word: 'avoid', phonetic: '/əˈvɔɪd/', pos: 'v.', category: '核心动词', meaning: '避免；躲避', example: 'We should avoid making the same mistake.', exampleCn: '我们应该避免犯同样的错误。' },
    { word: 'benefit', phonetic: '/ˈbenɪfɪt/', pos: 'v. / n.', category: '核心动词', meaning: '使受益；益处', example: 'Reading benefits both mind and body.', exampleCn: '阅读对身心都有益。' },
    { word: 'boost', phonetic: '/buːst/', pos: 'v.', category: '核心动词', meaning: '促进；提升', example: 'The policy boosted the local economy.', exampleCn: '这项政策促进了当地经济。' },
    { word: 'calculate', phonetic: '/ˈkælkjuleɪt/', pos: 'v.', category: '核心动词', meaning: '计算；估计', example: 'Please calculate the total cost carefully.', exampleCn: '请仔细计算总费用。' },
    { word: 'communicate', phonetic: '/kəˈmjuːnɪkeɪt/', pos: 'v.', category: '核心动词', meaning: '交流；沟通', example: 'We communicate mainly through email.', exampleCn: '我们主要通过电子邮件交流。' },
    { word: 'compare', phonetic: '/kəmˈpeə(r)/', pos: 'v.', category: '核心动词', meaning: '比较；对比', example: 'Compare your answers with your partner’s.', exampleCn: '和同伴对比一下答案。' },
    { word: 'compete', phonetic: '/kəmˈpiːt/', pos: 'v.', category: '核心动词', meaning: '竞争；比赛', example: 'Many students compete for the scholarship.', exampleCn: '许多学生竞争这份奖学金。' },
    { word: 'concentrate', phonetic: '/ˈkɒnsntreɪt/', pos: 'v.', category: '核心动词', meaning: '集中；专注', example: 'It is hard to concentrate in a noisy room.', exampleCn: '在嘈杂的房间里很难集中注意力。' },
    { word: 'conduct', phonetic: '/kənˈdʌkt/', pos: 'v.', category: '核心动词', meaning: '实施；进行', example: 'The team conducted a survey last month.', exampleCn: '团队上个月做了一项调查。' },
    { word: 'confirm', phonetic: '/kənˈfɜːm/', pos: 'v.', category: '核心动词', meaning: '确认；证实', example: 'Please confirm your attendance before Friday.', exampleCn: '请在周五前确认是否参加。' },
    { word: 'consider', phonetic: '/kənˈsɪdə(r)/', pos: 'v.', category: '核心动词', meaning: '考虑；认为', example: 'We should consider the cost first.', exampleCn: '我们应该先考虑成本。' },
    { word: 'convince', phonetic: '/kənˈvɪns/', pos: 'v.', category: '核心动词', meaning: '说服；使确信', example: 'He convinced me that the plan would work.', exampleCn: '他说服我这个计划可行。' },
    { word: 'cooperate', phonetic: '/kəʊˈɒpəreɪt/', pos: 'v.', category: '核心动词', meaning: '合作；配合', example: 'The two teams cooperated very well.', exampleCn: '两个团队合作得很好。' },
    { word: 'depend', phonetic: '/dɪˈpend/', pos: 'v.', category: '核心动词', meaning: '依靠；取决于', example: 'Success depends on careful preparation.', exampleCn: '成功取决于周密的准备。' },
    { word: 'describe', phonetic: '/dɪˈskraɪb/', pos: 'v.', category: '核心动词', meaning: '描述；形容', example: 'Can you describe the man you saw?', exampleCn: '你能描述一下你看到的那个人吗？' },
    { word: 'determine', phonetic: '/dɪˈtɜːmɪn/', pos: 'v.', category: '核心动词', meaning: '决定；确定', example: 'We need to determine the cause of the problem.', exampleCn: '我们需要确定问题的原因。' },
    { word: 'develop', phonetic: '/dɪˈveləp/', pos: 'v.', category: '核心动词', meaning: '发展；培养', example: 'The school developed a new reading program.', exampleCn: '学校开发了一个新的阅读项目。' },
    { word: 'devote', phonetic: '/dɪˈvəʊt/', pos: 'v.', category: '核心动词', meaning: '投入；奉献', example: 'She devotes two hours a day to reading.', exampleCn: '她每天投入两小时阅读。' },
    { word: 'discover', phonetic: '/dɪˈskʌvə(r)/', pos: 'v.', category: '核心动词', meaning: '发现；发觉', example: 'Scientists discovered a new way to save energy.', exampleCn: '科学家发现了一种节能的新方法。' },
    { word: 'encourage', phonetic: '/ɪnˈkʌrɪdʒ/', pos: 'v.', category: '核心动词', meaning: '鼓励；支持', example: 'My teacher encouraged me to keep writing.', exampleCn: '老师鼓励我坚持写作。' },
    { word: 'ensure', phonetic: '/ɪnˈʃʊə(r)/', pos: 'v.', category: '核心动词', meaning: '确保；保证', example: 'Please ensure that the door is locked.', exampleCn: '请确保门已锁好。' },
    { word: 'establish', phonetic: '/ɪˈstæblɪʃ/', pos: 'v.', category: '核心动词', meaning: '建立；确立', example: 'The company was established in 2005.', exampleCn: '这家公司成立于2005年。' },
    { word: 'estimate', phonetic: '/ˈestɪmeɪt/', pos: 'v. / n.', category: '核心动词', meaning: '估计；估算', example: 'It is estimated that the trip will take two days.', exampleCn: '据估计这趟旅行需要两天。' },
    { word: 'evaluate', phonetic: '/ɪˈvæljueɪt/', pos: 'v.', category: '核心动词', meaning: '评估；评价', example: 'The teacher evaluated our performance fairly.', exampleCn: '老师公正地评估了我们的表现。' },
    { word: 'examine', phonetic: '/ɪɡˈzæmɪn/', pos: 'v.', category: '核心动词', meaning: '检查；审视', example: 'The doctor examined the patient carefully.', exampleCn: '医生仔细检查了病人。' },
    { word: 'exchange', phonetic: '/ɪksˈtʃeɪndʒ/', pos: 'v. / n.', category: '核心动词', meaning: '交换；交流', example: 'We exchanged ideas after the discussion.', exampleCn: '讨论后我们交换了意见。' },
    { word: 'expect', phonetic: '/ɪkˈspekt/', pos: 'v.', category: '核心动词', meaning: '期待；预料', example: 'We expect to hear from you soon.', exampleCn: '我们期待很快收到你的回复。' },
    { word: 'explore', phonetic: '/ɪkˈsplɔː(r)/', pos: 'v.', category: '核心动词', meaning: '探索；探究', example: 'The course explores different cultures.', exampleCn: '这门课程探索不同文化。' },
    { word: 'express', phonetic: '/ɪkˈspres/', pos: 'v.', category: '核心动词', meaning: '表达；表示', example: 'It is important to express your feelings.', exampleCn: '表达你的感受很重要。' },
    { word: 'extend', phonetic: '/ɪkˈstend/', pos: 'v.', category: '核心动词', meaning: '延长；扩展', example: 'We extended the deadline by one week.', exampleCn: '我们把截止日期延长了一周。' },
    { word: 'focus', phonetic: '/ˈfəʊkəs/', pos: 'v. / n.', category: '核心动词', meaning: '集中；焦点', example: 'You should focus on your weak points.', exampleCn: '你应该集中精力攻克弱项。' },
    { word: 'forbid', phonetic: '/fəˈbɪd/', pos: 'v.', category: '核心动词', meaning: '禁止；不许', example: 'The rules forbid smoking in the building.', exampleCn: '规定禁止在楼内吸烟。' },
    { word: 'gather', phonetic: '/ˈɡæðə(r)/', pos: 'v.', category: '核心动词', meaning: '聚集；收集', example: 'We gathered a lot of useful information.', exampleCn: '我们收集了大量有用信息。' },
    { word: 'generate', phonetic: '/ˈdʒenəreɪt/', pos: 'v.', category: '核心动词', meaning: '产生；生成', example: 'The plan will generate new jobs.', exampleCn: '该计划将创造新的就业机会。' },
    { word: 'guarantee', phonetic: '/ˌɡærənˈtiː/', pos: 'v. / n.', category: '核心动词', meaning: '保证；担保', example: 'Hard work does not always guarantee success.', exampleCn: '努力并不总能保证成功。' },
    { word: 'handle', phonetic: '/ˈhændl/', pos: 'v.', category: '核心动词', meaning: '处理；应付', example: 'She handled the problem very calmly.', exampleCn: '她非常冷静地处理了这个问题。' },
    { word: 'ignore', phonetic: '/ɪɡˈnɔː(r)/', pos: 'v.', category: '核心动词', meaning: '忽视；不理', example: 'Do not ignore small details in writing.', exampleCn: '不要忽视写作中的小细节。' },
    { word: 'imagine', phonetic: '/ɪˈmædʒɪn/', pos: 'v.', category: '核心动词', meaning: '想象；设想', example: 'Imagine living in a big city.', exampleCn: '想象一下住在大城市。' },
    { word: 'imply', phonetic: '/ɪmˈplaɪ/', pos: 'v.', category: '核心动词', meaning: '暗示；意味着', example: 'His silence seemed to imply agreement.', exampleCn: '他的沉默似乎意味着同意。' },
    { word: 'improve', phonetic: '/ɪmˈpruːv/', pos: 'v.', category: '核心动词', meaning: '改善；提高', example: 'Listening every day can improve your English.', exampleCn: '每天听英语能提高你的水平。' },
    { word: 'include', phonetic: '/ɪnˈkluːd/', pos: 'v.', category: '核心动词', meaning: '包括；包含', example: 'The price includes breakfast.', exampleCn: '价格包含早餐。' },
    { word: 'increase', phonetic: '/ɪnˈkriːs/', pos: 'v. / n.', category: '核心动词', meaning: '增加；增长', example: 'The number of students increased rapidly.', exampleCn: '学生人数迅速增加。' },
    { word: 'indicate', phonetic: '/ˈɪndɪkeɪt/', pos: 'v.', category: '核心动词', meaning: '表明；指出', example: 'The results indicate a clear trend.', exampleCn: '结果表明了明显的趋势。' },
    { word: 'influence', phonetic: '/ˈɪnfluəns/', pos: 'v. / n.', category: '核心动词', meaning: '影响；作用', example: 'Parents influence their children greatly.', exampleCn: '父母对孩子影响很大。' },
    { word: 'inform', phonetic: '/ɪnˈfɔːm/', pos: 'v.', category: '核心动词', meaning: '通知；告知', example: 'Please inform me of any changes.', exampleCn: '如有变动请通知我。' },
    { word: 'insist', phonetic: '/ɪnˈsɪst/', pos: 'v.', category: '核心动词', meaning: '坚持；坚决要求', example: 'She insisted on checking the report again.', exampleCn: '她坚持再检查一遍报告。' },
    { word: 'inspire', phonetic: '/ɪnˈspaɪə(r)/', pos: 'v.', category: '核心动词', meaning: '激励；启发', example: 'His story inspired many young people.', exampleCn: '他的故事激励了许多年轻人。' },
    { word: 'introduce', phonetic: '/ˌɪntrəˈdjuːs/', pos: 'v.', category: '核心动词', meaning: '介绍；引进', example: 'Let me introduce our new teacher.', exampleCn: '让我介绍一下我们的新老师。' },
    { word: 'investigate', phonetic: '/ɪnˈvestɪɡeɪt/', pos: 'v.', category: '核心动词', meaning: '调查；研究', example: 'The police are investigating the case.', exampleCn: '警方正在调查此案。' },
    { word: 'involve', phonetic: '/ɪnˈvɒlv/', pos: 'v.', category: '核心动词', meaning: '涉及；使参与', example: 'The job involves a lot of travel.', exampleCn: '这份工作涉及大量出差。' },
    { word: 'maintain', phonetic: '/meɪnˈteɪn/', pos: 'v.', category: '核心动词', meaning: '维持；保养', example: 'It is important to maintain a good habit.', exampleCn: '保持好习惯很重要。' },
    { word: 'manage', phonetic: '/ˈmænɪdʒ/', pos: 'v.', category: '核心动词', meaning: '设法做到；管理', example: 'We managed to finish on time.', exampleCn: '我们设法按时完成了。' },
    { word: 'mention', phonetic: '/ˈmenʃn/', pos: 'v.', category: '核心动词', meaning: '提及；说起', example: 'He mentioned your name in the meeting.', exampleCn: '他在会上提到了你的名字。' },
    { word: 'motivate', phonetic: '/ˈməʊtɪveɪt/', pos: 'v.', category: '核心动词', meaning: '激励；促使', example: 'Good grades motivate students to study harder.', exampleCn: '好成绩激励学生更加努力。' },
    { word: 'observe', phonetic: '/əbˈzɜːv/', pos: 'v.', category: '核心动词', meaning: '观察；遵守', example: 'We observed several changes in the room.', exampleCn: '我们观察到房间里几处变化。' },
    { word: 'obtain', phonetic: '/əbˈteɪn/', pos: 'v.', category: '核心动词', meaning: '获得；取得', example: 'You can obtain the form at the office.', exampleCn: '你可以在办公室领取表格。' },
    { word: 'offer', phonetic: '/ˈɒfə(r)/', pos: 'v. / n.', category: '核心动词', meaning: '提供；提议', example: 'The school offers many useful courses.', exampleCn: '学校提供许多实用的课程。' },
    { word: 'organize', phonetic: '/ˈɔːɡənaɪz/', pos: 'v.', category: '核心动词', meaning: '组织；安排', example: 'They organized a charity event last week.', exampleCn: '他们上周组织了一场慈善活动。' },
    { word: 'participate', phonetic: '/pɑːˈtɪsɪpeɪt/', pos: 'v.', category: '核心动词', meaning: '参与；参加', example: 'Everyone can participate in the discussion.', exampleCn: '每个人都可以参与讨论。' },
    { word: 'permit', phonetic: '/pəˈmɪt/', pos: 'v.', category: '核心动词', meaning: '允许；许可', example: 'Visitors are not permitted to enter.', exampleCn: '访客不得入内。' },

    /* 高频名词 */
    { word: 'advantage', phonetic: '/ədˈvɑːntɪdʒ/', pos: 'n.', category: '高频名词', meaning: '优势；有利条件', example: 'Good English is a great advantage.', exampleCn: '良好的英语是一大优势。' },
    { word: 'agreement', phonetic: '/əˈɡriːmənt/', pos: 'n.', category: '高频名词', meaning: '协议；一致', example: 'We reached an agreement after the talk.', exampleCn: '会谈后我们达成了协议。' },
    { word: 'amount', phonetic: '/əˈmaʊnt/', pos: 'n.', category: '高频名词', meaning: '数量；总额', example: 'A large amount of time was wasted.', exampleCn: '大量时间被浪费了。' },
    { word: 'attention', phonetic: '/əˈtenʃn/', pos: 'n.', category: '高频名词', meaning: '注意；关注', example: 'Please pay attention to the details.', exampleCn: '请注意细节。' },
    { word: 'behavior', phonetic: '/bɪˈheɪvjə(r)/', pos: 'n.', category: '高频名词', meaning: '行为；举止', example: 'His behavior surprised everyone.', exampleCn: '他的行为让所有人惊讶。' },
    { word: 'belief', phonetic: '/bɪˈliːf/', pos: 'n.', category: '高频名词', meaning: '信念；信仰', example: 'She has a strong belief in herself.', exampleCn: '她对自己有坚定的信念。' },
    { word: 'chance', phonetic: '/tʃɑːns/', pos: 'n.', category: '高频名词', meaning: '机会；可能性', example: 'This is your chance to succeed.', exampleCn: '这是你成功的机会。' },
    { word: 'choice', phonetic: '/tʃɔɪs/', pos: 'n.', category: '高频名词', meaning: '选择；挑选', example: 'We have no choice but to wait.', exampleCn: '我们别无选择只能等待。' },
    { word: 'communication', phonetic: '/kəˌmjuːnɪˈkeɪʃn/', pos: 'n.', category: '高频名词', meaning: '交流；沟通', example: 'Communication is key to teamwork.', exampleCn: '沟通是团队合作的关键。' },
    { word: 'community', phonetic: '/kəˈmjuːnəti/', pos: 'n.', category: '高频名词', meaning: '社区；群体', example: 'Our community is clean and quiet.', exampleCn: '我们的社区干净又安静。' },
    { word: 'condition', phonetic: '/kənˈdɪʃn/', pos: 'n.', category: '高频名词', meaning: '条件；状况', example: 'The room is in good condition.', exampleCn: '房间状况良好。' },
    { word: 'confidence', phonetic: '/ˈkɒnfɪdəns/', pos: 'n.', category: '高频名词', meaning: '信心；自信', example: 'She spoke with great confidence.', exampleCn: '她充满信心地发言。' },
    { word: 'culture', phonetic: '/ˈkʌltʃə(r)/', pos: 'n.', category: '高频名词', meaning: '文化；修养', example: 'I enjoy learning about different cultures.', exampleCn: '我喜欢了解不同文化。' },
    { word: 'decision', phonetic: '/dɪˈsɪʒn/', pos: 'n.', category: '高频名词', meaning: '决定；决议', example: 'It was a difficult decision.', exampleCn: '这是个艰难的决定。' },
    { word: 'development', phonetic: '/dɪˈveləpmənt/', pos: 'n.', category: '高频名词', meaning: '发展；开发', example: 'The development of technology is rapid.', exampleCn: '科技发展迅速。' },
    { word: 'difference', phonetic: '/ˈdɪfrəns/', pos: 'n.', category: '高频名词', meaning: '差异；不同', example: 'There is a big difference between them.', exampleCn: '他们之间有很大差异。' },
    { word: 'education', phonetic: '/ˌedʒuˈkeɪʃn/', pos: 'n.', category: '高频名词', meaning: '教育；培养', example: 'Education changes people’s lives.', exampleCn: '教育改变人生。' },
    { word: 'effort', phonetic: '/ˈefət/', pos: 'n.', category: '高频名词', meaning: '努力；力气', example: 'Please make more effort.', exampleCn: '请再努力一些。' },
    { word: 'experience', phonetic: '/ɪkˈspɪəriəns/', pos: 'n.', category: '高频名词', meaning: '经验；经历', example: 'I have no teaching experience.', exampleCn: '我没有教学经验。' },
    { word: 'fact', phonetic: '/fækt/', pos: 'n.', category: '高频名词', meaning: '事实；实际', example: 'This is a well-known fact.', exampleCn: '这是众所周知的事实。' },
    { word: 'future', phonetic: '/ˈfjuːtʃə(r)/', pos: 'n.', category: '高频名词', meaning: '未来；前途', example: 'The future looks bright.', exampleCn: '未来看起来很光明。' },
    { word: 'goal', phonetic: '/ɡəʊl/', pos: 'n.', category: '高频名词', meaning: '目标；目的', example: 'My goal is to pass CET-4.', exampleCn: '我的目标是通过四级。' },
    { word: 'habit', phonetic: '/ˈhæbɪt/', pos: 'n.', category: '高频名词', meaning: '习惯；习性', example: 'Reading is a good habit.', exampleCn: '阅读是个好习惯。' },
    { word: 'health', phonetic: '/helθ/', pos: 'n.', category: '高频名词', meaning: '健康；卫生', example: 'Health is more important than money.', exampleCn: '健康比金钱重要。' },
    { word: 'history', phonetic: '/ˈhɪstri/', pos: 'n.', category: '高频名词', meaning: '历史；履历', example: 'China has a long history.', exampleCn: '中国历史悠久。' },
    { word: 'idea', phonetic: '/aɪˈdɪə/', pos: 'n.', category: '高频名词', meaning: '想法；主意', example: 'That is a great idea.', exampleCn: '那是个好主意。' },
    { word: 'improvement', phonetic: '/ɪmˈpruːvmənt/', pos: 'n.', category: '高频名词', meaning: '改进；进步', example: 'There is a clear improvement.', exampleCn: '有明显进步。' },
    { word: 'information', phonetic: '/ˌɪnfəˈmeɪʃn/', pos: 'n.', category: '高频名词', meaning: '信息；资料', example: 'We need more information.', exampleCn: '我们需要更多信息。' },
    { word: 'knowledge', phonetic: '/ˈnɒlɪdʒ/', pos: 'n.', category: '高频名词', meaning: '知识；了解', example: 'Knowledge is power.', exampleCn: '知识就是力量。' },
    { word: 'level', phonetic: '/ˈlevl/', pos: 'n.', category: '高频名词', meaning: '水平；等级', example: 'His English level is high.', exampleCn: '他的英语水平很高。' },
    { word: 'life', phonetic: '/laɪf/', pos: 'n.', category: '高频名词', meaning: '生活；生命', example: 'Campus life is colorful.', exampleCn: '校园生活丰富多彩。' },
    { word: 'method', phonetic: '/ˈmeθəd/', pos: 'n.', category: '高频名词', meaning: '方法；办法', example: 'This method works well.', exampleCn: '这个方法很有效。' },
    { word: 'moment', phonetic: '/ˈməʊmənt/', pos: 'n.', category: '高频名词', meaning: '时刻；片刻', example: 'Wait a moment, please.', exampleCn: '请稍等。' },
    { word: 'nature', phonetic: '/ˈneɪtʃə(r)/', pos: 'n.', category: '高频名词', meaning: '自然；本质', example: 'We should protect nature.', exampleCn: '我们应该保护自然。' },
    { word: 'notice', phonetic: '/ˈnəʊtɪs/', pos: 'n.', category: '高频名词', meaning: '通知；注意', example: 'I saw a notice on the board.', exampleCn: '我在公告栏看到一则通知。' },
    { word: 'opinion', phonetic: '/əˈpɪnjən/', pos: 'n.', category: '高频名词', meaning: '观点；意见', example: 'In my opinion, this is right.', exampleCn: '在我看来这是对的。' },
    { word: 'part', phonetic: '/pɑːt/', pos: 'n.', category: '高频名词', meaning: '部分；角色', example: 'Take part in the activity.', exampleCn: '参加活动。' },
    { word: 'person', phonetic: '/ˈpɜːsn/', pos: 'n.', category: '高频名词', meaning: '人；个人', example: 'He is a kind person.', exampleCn: '他是个善良的人。' },
    { word: 'plan', phonetic: '/plæn/', pos: 'n.', category: '高频名词', meaning: '计划；方案', example: 'What is your plan for today?', exampleCn: '你今天的计划是什么？' },
    { word: 'point', phonetic: '/pɔɪnt/', pos: 'n.', category: '高频名词', meaning: '要点；观点', example: 'That is a good point.', exampleCn: '那是个好观点。' },
    { word: 'problem', phonetic: '/ˈprɒbləm/', pos: 'n.', category: '高频名词', meaning: '问题；难题', example: 'We can solve this problem.', exampleCn: '我们能解决这个问题。' },
    { word: 'process', phonetic: '/ˈprəʊses/', pos: 'n.', category: '高频名词', meaning: '过程；进程', example: 'Learning is a slow process.', exampleCn: '学习是个缓慢的过程。' },
    { word: 'progress', phonetic: '/ˈprəʊɡres/', pos: 'n.', category: '高频名词', meaning: '进步；进展', example: 'You have made great progress.', exampleCn: '你进步很大。' },
    { word: 'purpose', phonetic: '/ˈpɜːpəs/', pos: 'n.', category: '高频名词', meaning: '目的；意图', example: 'What is the purpose of this meeting?', exampleCn: '这次会议的目的是什么？' },
    { word: 'quality', phonetic: '/ˈkwɒləti/', pos: 'n.', category: '高频名词', meaning: '质量；品质', example: 'The quality of the product is high.', exampleCn: '产品质量很高。' },
    { word: 'reason', phonetic: '/ˈriːzn/', pos: 'n.', category: '高频名词', meaning: '原因；理由', example: 'What is the reason for the delay?', exampleCn: '延误的原因是什么？' },
    { word: 'result', phonetic: '/rɪˈzʌlt/', pos: 'n.', category: '高频名词', meaning: '结果；成果', example: 'The result was surprising.', exampleCn: '结果令人惊讶。' },
    { word: 'role', phonetic: '/rəʊl/', pos: 'n.', category: '高频名词', meaning: '角色；作用', example: 'Education plays an important role.', exampleCn: '教育扮演重要角色。' },
    { word: 'situation', phonetic: '/ˌsɪtʃuˈeɪʃn/', pos: 'n.', category: '高频名词', meaning: '情况；形势', example: 'The situation is getting better.', exampleCn: '情况正在好转。' },
    { word: 'skill', phonetic: '/skɪl/', pos: 'n.', category: '高频名词', meaning: '技能；技巧', example: 'Communication is an important skill.', exampleCn: '沟通是重要技能。' },

    /* 常用形容词 */
    { word: 'abundant', phonetic: '/əˈbʌndənt/', pos: 'adj.', category: '常用形容词', meaning: '丰富的；充裕的', example: 'The library has abundant resources.', exampleCn: '图书馆资源丰富。' },
    { word: 'academic', phonetic: '/ˌækəˈdemɪk/', pos: 'adj.', category: '常用形容词', meaning: '学术的；学业的', example: 'His academic performance is excellent.', exampleCn: '他的学业成绩很优秀。' },
    { word: 'ambitious', phonetic: '/æmˈbɪʃəs/', pos: 'adj.', category: '常用形容词', meaning: '有雄心的；野心勃勃的', example: 'She is an ambitious young woman.', exampleCn: '她是个有雄心的年轻女性。' },
    { word: 'attractive', phonetic: '/əˈtræktɪv/', pos: 'adj.', category: '常用形容词', meaning: '有吸引力的；漂亮的', example: 'The offer is very attractive.', exampleCn: '这个提议很有吸引力。' },
    { word: 'aware', phonetic: '/əˈweə(r)/', pos: 'adj.', category: '常用形容词', meaning: '意识到的；知道的', example: 'Are you aware of the risk?', exampleCn: '你意识到风险了吗？' },
    { word: 'beneficial', phonetic: '/ˌbenɪˈfɪʃl/', pos: 'adj.', category: '常用形容词', meaning: '有益的；有利的', example: 'Exercise is beneficial to health.', exampleCn: '锻炼对健康有益。' },
    { word: 'capable', phonetic: '/ˈkeɪpəbl/', pos: 'adj.', category: '常用形容词', meaning: '有能力的；能胜任的', example: 'She is capable of solving the problem.', exampleCn: '她有能力解决这个问题。' },
    { word: 'cautious', phonetic: '/ˈkɔːʃəs/', pos: 'adj.', category: '常用形容词', meaning: '谨慎的；小心的', example: 'Be cautious when making decisions.', exampleCn: '做决定时要谨慎。' },
    { word: 'competitive', phonetic: '/kəmˈpetətɪv/', pos: 'adj.', category: '常用形容词', meaning: '竞争的；有竞争力的', example: 'The job market is competitive.', exampleCn: '就业市场竞争激烈。' },
    { word: 'complex', phonetic: '/ˈkɒmpleks/', pos: 'adj.', category: '常用形容词', meaning: '复杂的；难懂的', example: 'This is a complex problem.', exampleCn: '这是个复杂的问题。' },
    { word: 'confident', phonetic: '/ˈkɒnfɪdənt/', pos: 'adj.', category: '常用形容词', meaning: '自信的；确信的', example: 'He is confident about the interview.', exampleCn: '他对面试很有信心。' },
    { word: 'conscious', phonetic: '/ˈkɒnʃəs/', pos: 'adj.', category: '常用形容词', meaning: '意识到的；有意识的', example: 'She was conscious of being watched.', exampleCn: '她意识到自己被注视着。' },
    { word: 'considerable', phonetic: '/kənˈsɪdərəbl/', pos: 'adj.', category: '常用形容词', meaning: '相当大的；可观的', example: 'The project needs considerable effort.', exampleCn: '这个项目需要相当大的努力。' },
    { word: 'consistent', phonetic: '/kənˈsɪstənt/', pos: 'adj.', category: '常用形容词', meaning: '一致的；始终如一的', example: 'His actions are consistent with his words.', exampleCn: '他言行一致。' },
    { word: 'constant', phonetic: '/ˈkɒnstənt/', pos: 'adj.', category: '常用形容词', meaning: '不断的；恒定的', example: 'She is under constant pressure.', exampleCn: '她承受着持续的压力。' },
    { word: 'creative', phonetic: '/kriˈeɪtɪv/', pos: 'adj.', category: '常用形容词', meaning: '有创造力的；创新的', example: 'We need creative solutions.', exampleCn: '我们需要有创意的解决方案。' },
    { word: 'crucial', phonetic: '/ˈkruːʃl/', pos: 'adj.', category: '常用形容词', meaning: '至关重要的；关键的', example: 'This is a crucial moment.', exampleCn: '这是关键时刻。' },
    { word: 'curious', phonetic: '/ˈkjʊəriəs/', pos: 'adj.', category: '常用形容词', meaning: '好奇的；求知欲强的', example: 'Children are curious about the world.', exampleCn: '孩子们对世界充满好奇。' },
    { word: 'distinct', phonetic: '/dɪˈstɪŋkt/', pos: 'adj.', category: '常用形容词', meaning: '明显不同的；清晰的', example: 'There are two distinct groups.', exampleCn: '有两个明显不同的群体。' },
    { word: 'efficient', phonetic: '/ɪˈfɪʃnt/', pos: 'adj.', category: '常用形容词', meaning: '高效的；效率高的', example: 'This is an efficient method.', exampleCn: '这是个高效的方法。' },
    { word: 'evident', phonetic: '/ˈevɪdənt/', pos: 'adj.', category: '常用形容词', meaning: '明显的；显然的', example: 'It is evident that he has improved.', exampleCn: '很明显他进步了。' },
    { word: 'familiar', phonetic: '/fəˈmɪliə(r)/', pos: 'adj.', category: '常用形容词', meaning: '熟悉的；常见的', example: 'I am familiar with this topic.', exampleCn: '我熟悉这个话题。' },
    { word: 'flexible', phonetic: '/ˈfleksəbl/', pos: 'adj.', category: '常用形容词', meaning: '灵活的；可变通的', example: 'We need a flexible plan.', exampleCn: '我们需要灵活的计划。' },
    { word: 'frequent', phonetic: '/ˈfriːkwənt/', pos: 'adj.', category: '常用形容词', meaning: '频繁的；经常的', example: 'He is a frequent visitor.', exampleCn: '他是常客。' },
    { word: 'gradual', phonetic: '/ˈɡrædʒuəl/', pos: 'adj.', category: '常用形容词', meaning: '逐渐的；渐进的', example: 'There was a gradual change.', exampleCn: '发生了逐渐的变化。' },
    { word: 'inevitable', phonetic: '/ɪnˈevɪtəbl/', pos: 'adj.', category: '常用形容词', meaning: '不可避免的；必然的', example: 'Change is inevitable.', exampleCn: '变化是不可避免的。' },
    { word: 'influential', phonetic: '/ˌɪnfluˈenʃl/', pos: 'adj.', category: '常用形容词', meaning: '有影响力的；有势力的', example: 'He is an influential teacher.', exampleCn: '他是位有影响力的老师。' },
    { word: 'intelligent', phonetic: '/ɪnˈtelɪdʒənt/', pos: 'adj.', category: '常用形容词', meaning: '聪明的；智能的', example: 'She is an intelligent student.', exampleCn: '她是个聪明的学生。' },
    { word: 'logical', phonetic: '/ˈlɒdʒɪkl/', pos: 'adj.', category: '常用形容词', meaning: '合逻辑的；合理的', example: 'That is a logical conclusion.', exampleCn: '那是个合乎逻辑的结论。' },
    { word: 'negative', phonetic: '/ˈneɡətɪv/', pos: 'adj.', category: '常用形容词', meaning: '消极的；否定的', example: 'Do not let negative thoughts stop you.', exampleCn: '别让消极的想法阻止你。' },
    { word: 'positive', phonetic: '/ˈpɒzətɪv/', pos: 'adj.', category: '常用形容词', meaning: '积极的；正面的', example: 'Keep a positive attitude.', exampleCn: '保持积极的态度。' },
    { word: 'practical', phonetic: '/ˈpræktɪkl/', pos: 'adj.', category: '常用形容词', meaning: '实用的；实际的', example: 'This is a practical method.', exampleCn: '这是个实用的方法。' },
    { word: 'relevant', phonetic: '/ˈreləvənt/', pos: 'adj.', category: '常用形容词', meaning: '相关的；切题的', example: 'Please give a relevant answer.', exampleCn: '请给出相关的回答。' },
    { word: 'reliable', phonetic: '/rɪˈlaɪəbl/', pos: 'adj.', category: '常用形容词', meaning: '可靠的；可信赖的', example: 'He is a reliable friend.', exampleCn: '他是个可靠的朋友。' },
    { word: 'responsible', phonetic: '/rɪˈspɒnsəbl/', pos: 'adj.', category: '常用形容词', meaning: '负责的；有责任心的', example: 'She is responsible for the project.', exampleCn: '她负责这个项目。' },

    /* 其他常考（写作高频副词与连词） */
    { word: 'actually', phonetic: '/ˈæktʃuəli/', pos: 'adv.', category: '其他常考', meaning: '实际上；确实', example: 'Actually, I have been there twice.', exampleCn: '实际上，我去过那里两次。' },
    { word: 'although', phonetic: '/ɔːlˈðəʊ/', pos: 'conj.', category: '其他常考', meaning: '虽然；尽管', example: 'Although it was difficult, we succeeded.', exampleCn: '尽管很难，我们还是成功了。' },
    { word: 'among', phonetic: '/əˈmʌŋ/', pos: 'prep.', category: '其他常考', meaning: '在……之中', example: 'He is popular among students.', exampleCn: '他在学生中很受欢迎。' },
    { word: 'besides', phonetic: '/bɪˈsaɪdz/', pos: 'adv. / prep.', category: '其他常考', meaning: '此外；除……之外', example: 'Besides, the price is too high.', exampleCn: '此外，价格也太高了。' },
    { word: 'consequently', phonetic: '/ˈkɒnsɪkwəntli/', pos: 'adv.', category: '其他常考', meaning: '因此；结果', example: 'He did not study; consequently, he failed.', exampleCn: '他没有学习，因此不及格。' },
    { word: 'furthermore', phonetic: '/ˌfɜːðəˈmɔː(r)/', pos: 'adv.', category: '其他常考', meaning: '此外；而且', example: 'Furthermore, the plan saves money.', exampleCn: '此外，这个计划还能省钱。' },
    { word: 'however', phonetic: '/haʊˈevə(r)/', pos: 'adv.', category: '其他常考', meaning: '然而；不过', example: 'It is useful; however, it is costly.', exampleCn: '它很有用，然而成本很高。' },
    { word: 'indeed', phonetic: '/ɪnˈdiːd/', pos: 'adv.', category: '其他常考', meaning: '确实；实在', example: 'The task is indeed challenging.', exampleCn: '这个任务确实有挑战性。' },
    { word: 'instead', phonetic: '/ɪnˈsted/', pos: 'adv.', category: '其他常考', meaning: '反而；代替', example: 'I did not watch TV; instead, I read.', exampleCn: '我没看电视，而是读书。' },
    { word: 'moreover', phonetic: '/mɔːˈrəʊvə(r)/', pos: 'adv.', category: '其他常考', meaning: '此外；而且', example: 'Moreover, it is easy to use.', exampleCn: '此外，它还很容易使用。' },
    { word: 'nevertheless', phonetic: '/ˌnevəðəˈles/', pos: 'adv.', category: '其他常考', meaning: '然而；尽管如此', example: 'It rained; nevertheless, we went out.', exampleCn: '下雨了，尽管如此我们还是出门了。' },
    { word: 'otherwise', phonetic: '/ˈʌðəwaɪz/', pos: 'adv.', category: '其他常考', meaning: '否则；另外', example: 'Hurry up, otherwise you will be late.', exampleCn: '快点，否则你会迟到。' },
    { word: 'similarly', phonetic: '/ˈsɪmələli/', pos: 'adv.', category: '其他常考', meaning: '相似地；同样地', example: 'Similarly, other students felt nervous.', exampleCn: '同样地，其他学生也感到紧张。' },
    { word: 'therefore', phonetic: '/ˈðeəfɔː(r)/', pos: 'adv.', category: '其他常考', meaning: '因此；所以', example: 'He worked hard; therefore, he passed.', exampleCn: '他很努力，因此通过了。' },
    { word: 'according', phonetic: '/əˈkɔːdɪŋ/', pos: 'adv.', category: '其他常考', meaning: '根据；按照（according to）', example: 'According to the report, sales rose.', exampleCn: '根据报告，销售额上升了。' }
  ];

  /**
   * 四级写作模板
   * content 使用模板字符串保存多行文本，方便复制按钮直接取用。
   */
  const writingTemplates = [
    {
      id: 'opinion',
      title: '观点选择型',
      tag: '高频',
      scene: '题目要求在两个观点中选择并说明理由',
      outline: ['引出话题', '表明立场', '两点理由', '总结观点'],
      content: `Nowadays, the topic of ... has aroused wide discussion. Some people hold the view that ..., while others argue that ...

From my perspective, I prefer the former / latter opinion for two main reasons. First of all, ... In addition, ...

Taking all these factors into consideration, we may safely draw the conclusion that ... Therefore, it is wise for us to ...`
    },
    {
      id: 'phenomenon',
      title: '现象解释型',
      tag: '社会类',
      scene: '解释某种社会现象产生的原因或影响',
      outline: ['描述现象', '分析原因', '说明影响', '提出看法'],
      content: `In recent years, the phenomenon of ... has attracted wide attention. It is not uncommon to see ... in our daily life.

There are several reasons behind this trend. To begin with, ... Moreover, ... As a result, ...

As far as I am concerned, this phenomenon should be viewed objectively. Only when we understand it properly can we make wiser decisions.`
    },
    {
      id: 'solution',
      title: '问题解决型',
      tag: '建议类',
      scene: '针对学习、生活或环境问题提出解决方法',
      outline: ['提出问题', '分析危害', '给出措施', '展望未来'],
      content: `With the rapid development of ..., ... has become a common concern among college students. If left unsolved, it may lead to serious consequences.

To address this problem, effective measures should be taken. First, ... Second, ... Finally, ...

I believe that if everyone makes a small effort, the situation will surely improve in the near future.`
    },
    {
      id: 'letter',
      title: '建议信 / 邀请信',
      tag: '书信类',
      scene: '写给朋友、老师或社团负责人的英文书信',
      outline: ['说明写信目的', '给出具体建议', '表达期待', '规范落款'],
      content: `Dear ...,

I am writing to ... I understand that you are facing some difficulty in ... Here are my suggestions.

To begin with, you had better ... In addition, it would be helpful if you could ... I hope my advice will be of some use to you.

I am looking forward to your early reply.

Yours sincerely,
Li Ming`
    },
    {
      id: 'notice',
      title: '通知 / 活动安排',
      tag: '应用文',
      scene: '校园活动、讲座或比赛的英文通知',
      outline: ['活动目的', '时间地点', '参与方式', '提醒事项'],
      content: `Notice

An activity named ... will be held in ... at ... The purpose of this activity is to ...

All students who are interested are welcome to take part in it. Please ... If you have any questions, feel free to contact us.

Student Union`
    },
    {
      id: 'chart',
      title: '图表作文',
      tag: '图表类',
      scene: '描述柱状图、折线图或表格中的数据变化',
      outline: ['概述图表', '描述趋势', '分析原因', '总结预测'],
      content: `As is shown in the chart, ... changed significantly during the period from ... to ...

The figures reveal that ... while ... There are likely several factors contributing to this change. For one thing, ... For another, ...

In conclusion, the trend is likely to continue. It is advisable that we should pay close attention to it.`
    }
  ];

  /** 四级翻译练习题 */
  const translationExercises = [
    {
      id: 't1', level: '基础',
      chinese: '随着科技的发展，人们越来越依赖智能手机。',
      english: 'With the development of technology, people are increasingly relying on smartphones.',
      points: ['With the development of...', 'increasingly', 'rely on']
    },
    {
      id: 't2', level: '基础',
      chinese: '保持健康的生活方式对大学生来说十分重要。',
      english: 'Maintaining a healthy lifestyle is of great importance to college students.',
      points: ['动名词作主语', 'be of great importance', 'college students']
    },
    {
      id: 't3', level: '基础',
      chinese: '这本书不仅有趣，而且能帮助我们了解西方文化。',
      english: 'This book is not only interesting but also helps us understand Western culture.',
      points: ['not only...but also...', 'help sb. do sth.', 'Western culture']
    },
    {
      id: 't4', level: '进阶',
      chinese: '只有通过不断练习，我们才能提高英语口语。',
      english: 'Only through constant practice can we improve our spoken English.',
      points: ['Only 置于句首倒装', 'constant practice', 'spoken English']
    },
    {
      id: 't5', level: '基础',
      chinese: '许多学生选择在图书馆学习，因为那里安静且资源丰富。',
      english: 'Many students choose to study in the library because it is quiet and rich in resources.',
      points: ['choose to do', 'because 引导原因状语', 'be rich in']
    },
    {
      id: 't6', level: '进阶',
      chinese: '政府应该采取措施减少空气污染。',
      english: 'The government should take measures to reduce air pollution.',
      points: ['take measures to do', 'reduce', 'air pollution']
    },
    {
      id: 't7', level: '进阶',
      chinese: '令我印象最深的是那位老师的耐心和责任心。',
      english: "What impressed me most was the teacher's patience and sense of responsibility.",
      points: ['主语从句', 'impress sb. most', 'sense of responsibility']
    },
    {
      id: 't8', level: '进阶',
      chinese: '尽管遇到了困难，他们还是按时完成了项目。',
      english: 'Despite the difficulties, they completed the project on time.',
      points: ['despite + 名词', 'complete the project', 'on time']
    },
    {
      id: 't9', level: '基础',
      chinese: '互联网为人们获取信息提供了极大便利。',
      english: 'The Internet provides people with great convenience in accessing information.',
      points: ['provide sb. with sth.', 'convenience', 'access information']
    },
    {
      id: 't10', level: '进阶',
      chinese: '我们应该学会在学习和休息之间保持平衡。',
      english: 'We should learn to keep a balance between study and rest.',
      points: ['learn to do', 'keep a balance', 'between...and...']
    },
    {
      id: 't11', level: '基础',
      chinese: '中国以瓷器闻名于世，其历史可以追溯到几千年前。',
      english: 'China is famous for its porcelain, whose history can be traced back thousands of years.',
      points: ['be famous for', 'whose 引导非限制性定语从句', 'trace back to']
    },
    {
      id: 't12', level: '进阶',
      chinese: '春节是中国最重要的传统节日，家人通常会团聚在一起。',
      english: 'The Spring Festival is the most important traditional festival in China, when families usually get together.',
      points: ['形容词最高级', 'when 引导非限制性定语从句', 'get together']
    },
    {
      id: 't13', level: '基础',
      chinese: '每天锻炼一小时对保持身体健康大有好处。',
      english: 'Exercising for an hour every day is of great benefit to keeping healthy.',
      points: ['动名词作主语', 'be of great benefit', 'keep healthy']
    },
    {
      id: 't14', level: '进阶',
      chinese: '只有通过全社会的共同努力，我们才能有效保护环境。',
      english: 'Only through the joint efforts of the whole society can we protect the environment effectively.',
      points: ['Only 置于句首倒装', 'joint efforts', 'protect the environment']
    },
    {
      id: 't15', level: '基础',
      chinese: '阅读不仅能开阔视野，还能丰富我们的知识。',
      english: 'Reading can not only broaden our horizons but also enrich our knowledge.',
      points: ['not only...but also...', 'broaden one\'s horizons', '动名词作主语']
    },
    {
      id: 't16', level: '进阶',
      chinese: '团队合作在完成复杂任务时起着至关重要的作用。',
      english: 'Teamwork plays a vital role in accomplishing complex tasks.',
      points: ['play a vital role in', '动名词作宾语', 'complex tasks']
    },
    {
      id: 't17', level: '基础',
      chinese: '中国茶文化历史悠久，深受世界各地人们的喜爱。',
      english: 'Chinese tea culture has a long history and is deeply loved by people around the world.',
      points: ['have a long history', '被动语态', 'around the world']
    },
    {
      id: 't18', level: '基础',
      chinese: '他因为学习刻苦、成绩优异而获得了奖学金。',
      english: 'He won a scholarship because of his hard work and excellent grades.',
      points: ['because of + 名词', 'hard work', 'excellent grades']
    },
    {
      id: 't19', level: '进阶',
      chinese: '地铁的开通大大缓解了城市的交通压力。',
      english: 'The opening of the subway has greatly relieved the traffic pressure in the city.',
      points: ['现在完成时', 'relieve the traffic pressure', 'the opening of']
    },
    {
      id: 't20', level: '进阶',
      chinese: '只要我们坚持不懈，最终就能实现自己的目标。',
      english: 'As long as we persevere, we will eventually achieve our goals.',
      points: ['as long as 引导条件状语', 'persevere', 'achieve one\'s goals']
    }
  ];

  /** 笔记分类 */
  const noteTags = ['词汇', '写作', '翻译', '语法', '其他'];

  return {
    navigation,
    featureCards,
    wordCategories,
    words,
    writingTemplates,
    translationExercises,
    noteTags
  };
})();
