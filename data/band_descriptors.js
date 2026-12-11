/* ============================================================================
   IELTS Writing Studio · V0.4.2-R3
   数据文件：IELTS 官方写作评分标准（Official Writing Band Descriptors）

   权威来源（已逐字核对）：
   1) 完整等级评分表（本地原件）：
      01-原始数据/ielts-writing-band-descriptors.pdf（9 页，页面标注 Updated May 2023）
      sha256: e3c88943ef92d98988ce4db454fd7fa8d8435f0b25e9ec667e3720a5c1168d1b
   2) 评分维度说明（本地原件）：
      01-原始数据/ielts-writing-key-assessment-criteria.pdf（4 页）
      sha256: 5e46074fab056620861710ba77fe6e8d183a9403a70b5228e00b96ef7e94422e
   3) 官方备考资源入口：
      https://ielts.org/take-a-test/preparation-resources/writing-test-resources/

   校对状态（2026-11-17 更新）：
   - Band 6 / 7 / 8 四维描述的英文（en 字段）已逐字对照本地官方 PDF 原件核验，
     proof: "verified"（已核对）。en 为官方原文逐字摘录，包括官方文档中个别
     缺少句号等原样细节（见核验报告），不做任何"修正"。
   - Task 1 的 TA 描述只保留 (Academic) 相关句子；同一单元格内的
     (General Training) 书信句子不收录（本模块仅适用 Academic），见核验报告。
   - 中文（cn 字段）一律为「中文学习解释，非官方逐字翻译」，已依据
     Updated May 2023 官方文本重新校订。
   - 页码 page 为该描述在 band-descriptors PDF 中的原始页码（1–9）。
   ============================================================================ */
(function () {
  "use strict";

  var meta = {
    app: "IELTS Writing Studio",
    module: "V0.4.2-R3",
    title: "IELTS 官方写作评分标准",
    titleEn: "Official Writing Band Descriptors",
    versionLabel: "Updated May 2023",
    versionNote: "官方评分表标注「Updated May 2023」。本页依据该版本整理，不声称其为 2026 年新版。",
    compiledAt: "2026-11-09",
    onlineVerified: true,
    verifiedAt: "2026-11-17",
    proofChip: "已核对 · 对照官方 PDF 原件（2026-11-17）",
    proofNote:
      "英文描述已逐字对照本地保存的官方 PDF 原件（Updated May 2023）核验，标记为「已核对」；中文均为学习解释，非官方逐字翻译。评分表中的粗体为限制得分的负面特征（纯文本摘录不保留粗体格式）。",
    cnDisclaimer: "中文学习解释，非官方逐字翻译",
    bandNote: "本页收录 Band 6 / 7 / 8 的学习摘要；Band 0–9 的完整官方描述请查阅官方评分表 PDF。",
    academicNote:
      "本工作台使用 Academic Task 1（图表 / 流程 / 地图）评分标准，不使用 General Training Task 1 书信标准。",
    localFiles: [
      { name: "ielts-writing-band-descriptors.pdf", dir: "01-原始数据/", pages: 9, sha256: "e3c88943ef92d98988ce4db454fd7fa8d8435f0b25e9ec667e3720a5c1168d1b" },
      { name: "ielts-writing-key-assessment-criteria.pdf", dir: "01-原始数据/", pages: 4, sha256: "5e46074fab056620861710ba77fe6e8d183a9403a70b5228e00b96ef7e94422e" },
    ],
  };

  var sources = [
    {
      id: "bd",
      label: "IELTS Writing Band Descriptors（完整等级评分表）",
      labelEn: "IELTS Writing Band Descriptors (public version)",
      url: "https://cdn.ielts.org/Guides/ielts-writing-band-descriptors.pdf",
      note: "Task 1 与 Task 2 四个维度 Band 0–9 完整描述 · Updated May 2023 · 本地原件已存于 01-原始数据/",
    },
    {
      id: "kc",
      label: "IELTS Writing Key Assessment Criteria（评分维度说明）",
      labelEn: "IELTS Writing Key Assessment Criteria",
      url: "https://ielts.org/cdn/Guides/ielts-writing-key-assessment-criteria.pdf",
      note: "四个评分维度含义与评分方式 · 本地原件已存于 01-原始数据/",
    },
    {
      id: "pr",
      label: "IELTS 官方写作备考资源页",
      labelEn: "IELTS Writing test resources",
      url: "https://ielts.org/take-a-test/preparation-resources/writing-test-resources/",
      note: "官方评分标准与备考资料的入口页面",
    },
  ];

  /* 评分规则：只陈述官方来源中的评分方式，不添加额外规则 */
  var rules = [
    {
      id: "R1",
      title: "两个任务各自独立评分",
      text: "Both the Academic and General Training Writing Modules consist of two tasks, Task 1 and Task 2. Each task is assessed independently.（两个任务分别独立评估，评分维度名称随任务不同：Task 2 为 TR，Task 1 为 TA。）",
    },
    {
      id: "R2",
      title: "同一任务内四个维度权重相同",
      text: "在一个任务内部，四个维度权重相同，各占该任务分数的四分之一（25%）。这是「任务内部」的比例。",
    },
    {
      id: "R3",
      title: "Task 2 权重更大（约为 Task 1 的两倍）",
      text: "官方说明：The assessment of Task 2 carries more weight in marking than Task 1。按官方备考资料说明，Task 2 对最终 Writing 成绩的贡献约为 Task 1 的两倍（约 2/3 与 1/3）。",
    },
    {
      id: "R4",
      title: "字数与建议时间",
      text: "Task 1 至少 150 词（官方维度说明：using a minimum of 150 words），建议 20 分钟；Task 2 至少 250 词（using a minimum of 250 words），建议 40 分钟。",
    },
    {
      id: "R5",
      title: "必须写成完整的连续文本",
      text: "官方说明：稿件若部分或全部抄袭，或未写成完整的连续文本（例如在答卷任何部分使用要点式 / 笔记式写法），都可能被扣分（scripts may be penalised）。",
    },
  ];

  var weightNote = {
    wrong: "常见误区：把「每个维度占 25%」当成「Task 1 占总分 25%」。",
    right:
      "正确理解：25% 只在「同一个任务内部」成立（四个维度等权）；两个任务之间，Task 2 的权重更大（约为 Task 1 的两倍），Task 1 约占总分 1/3、Task 2 约占 2/3。",
  };

  /* ---------- 维度官方定义（Key Assessment Criteria 逐字摘录，已核对） ---------- */
  var DEF = {
    TA: "The TA criterion assesses the ability to summarise the information provided in the diagram by: selecting key features of the information; providing sufficient detail to illustrate these features; reporting the information, figures and trends accurately; comparing or contrasting the information by adequately highlighting the identifiable trends, principal changes or differences in the data and other inputs (rather than mechanical description reporting detail); presenting the response in an appropriate format.",
    TR: "The TR criterion assesses: how fully the candidate responds to the task; how adequately the main ideas are extended and supported; how clearly the candidate opens the discourse, establishes their position and formulates conclusions; how appropriate the format of the response is to the task.",
    CC: "This criterion is concerned with the overall organisation and logical development of the message: how the response organises and links information, ideas and language. Coherence refers to the linking of ideas through logical sequencing, while cohesion refers to the varied and appropriate use of cohesive devices (e.g. logical connectors, conjunctions and pronouns) to assist in making clear the relationships between and within sentences.",
    LR: "This criterion refers to the range of vocabulary the candidate has used and the accuracy and appropriacy of that use in terms of the specific task.",
    GRA: "The GRA criterion assesses: the range and appropriacy of structures used in a given response (e.g. simple, compound and complex sentences); the accuracy of simple, compound and complex sentences; the density and communicative effect of grammatical errors; the accurate and appropriate use of punctuation.",
  };

  /* =====================================================================
     Task 2 · 大作文（评分表 PDF 第 7–8 页：Band 9–7 在第 7 页，6–5 在第 8 页）
     ===================================================================== */
  var TR = {
    id: "TR", abbr: "TR",
    nameEn: "Task Response", nameZh: "任务回应",
    focus: "是否充分回应题目、立场是否清晰且得到发展、观点是否有展开与支撑。",
    taskOnly: "T2",
    defEn: DEF.TR,
    bands: {
      8: {
        page: 7,
        proof: "verified",
        cn: "题目得到恰当且充分的回应；针对问题提出清晰且发展充分的立场；观点相关、展开与支撑充分；内容可能偶有遗漏或失误。",
        en: "The prompt is appropriately and sufficiently addressed. A clear and well-developed position is presented in response to the question/s. Ideas are relevant, well extended and supported. There may be occasional omissions or lapses in content.",
      },
      7: {
        page: 7,
        proof: "verified",
        cn: "题目的主要部分得到恰当回应；提出清晰且经过发展的立场；主要观点有展开与支撑，但可能倾向过度概括，或支撑观点／材料缺乏聚焦与精确性。",
        en: "The main parts of the prompt are appropriately addressed. A clear and developed position is presented. Main ideas are extended and supported but there may be a tendency to over-generalise or there may be a lack of focus and precision in supporting ideas/material.",
      },
      6: {
        page: 8,
        proof: "verified",
        cn: "题目的主要部分得到回应（部分覆盖可能不如其他部分充分），并使用适当的格式；提出的立场与题目直接相关，但得出的结论可能不清晰、缺乏依据或重复；主要观点相关，但部分展开不足或不够清晰，部分支撑论证与论据可能相关性较低或不够充分。",
        en: "The main parts of the prompt are addressed (though some may be more fully covered than others). An appropriate format is used. A position is presented that is directly relevant to the prompt, although the conclusions drawn may be unclear, unjustified or repetitive. Main ideas are relevant, but some may be insufficiently developed or may lack clarity, while some supporting arguments and evidence may be less relevant or inadequate.",
      },
    },
    checks: [
      "题目的主要部分是否都得到回应（含题目中的每一问）？",
      "立场是否清晰，并得到充分发展（引言、主体、结论一致）？",
      "主要观点是否有展开与支撑，而不只是罗列？",
      "是否避免过度概括（all people、always、never）和无关内容？",
    ],
  };

  var CC2 = {
    id: "CC", abbr: "CC",
    nameEn: "Coherence and Cohesion", nameZh: "连贯与衔接",
    focus: "信息与观点是否按逻辑排序、衔接是否自然、分段是否支撑整体连贯。",
    bothTasks: true,
    defEn: DEF.CC,
    bands: {
      8: {
        page: 7,
        proof: "verified",
        cn: "文意可以轻松跟随；信息与观点按逻辑排序，衔接处理良好；连贯与衔接可能偶有失误；分段使用充分且恰当。",
        en: "The message can be followed with ease. Information and ideas are logically sequenced, and cohesion is well managed. Occasional lapses in coherence and cohesion may occur. Paragraphing is used sufficiently and appropriately.",
      },
      7: {
        page: 7,
        proof: "verified",
        cn: "信息与观点按逻辑组织，全文推进清晰（可能偶有少量失误，但属轻微）；包括指代与替换在内的多种衔接手段使用灵活，但存在一些不准确或使用过度／不足；分段总体上有效支撑整体连贯，段内观点排列总体合乎逻辑。",
        en: "Information and ideas are logically organised, and there is a clear progression throughout the response. (A few lapses may occur, but these are minor.) A range of cohesive devices including reference and substitution is used flexibly but with some inaccuracies or some over/under use. Paragraphing is generally used effectively to support overall coherence, and the sequencing of ideas within a paragraph is generally logical.",
      },
      6: {
        page: 8,
        proof: "verified",
        cn: "信息与观点总体安排连贯，整体推进清晰；衔接手段有一定效果，但句内或句间的衔接可能因误用、过度使用或遗漏而显得有误或机械；指代与替换的使用可能缺乏灵活性或清晰度，造成一些重复或错误；分段不总是合乎逻辑，段落中心话题不总是清楚。",
        en: "Information and ideas are generally arranged coherently and there is a clear overall progression. Cohesive devices are used to some good effect but cohesion within and/or between sentences may be faulty or mechanical due to misuse, overuse or omission. The use of reference and substitution may lack flexibility or clarity and result in some repetition or error. Paragraphing may not always be logical and/or the central topic may not always be clear.",
      },
    },
    checks: [
      "段落推进是否合理：每一段是否只承担一个功能（背景 / 立场 / 主体 / 结论）？",
      "连接是否自然：是否靠内容逻辑推进，而不是堆砌 However、Moreover？",
      "指代与替换是否清晰：this、they、such a trend 等是否指向明确？",
      "分段是否恰当：是否一段到底，或每两句就分段？",
    ],
  };

  var LR2 = {
    id: "LR", abbr: "LR",
    nameEn: "Lexical Resource", nameZh: "词汇资源",
    focus: "词汇量是否足够、选词是否准确得体、搭配与拼写是否可靠。",
    bothTasks: true,
    defEn: DEF.LR,
    bands: {
      8: {
        page: 7,
        proof: "verified",
        cn: "词汇资源面广，流畅、灵活地用于表达精确含义；能娴熟使用不常见和／或习语表达（在合适时），尽管选词与搭配偶有不准；拼写与／或构词偶有错误，但对交流影响极小。",
        en: "A wide resource is fluently and flexibly used to convey precise meanings. There is skilful use of uncommon and/or idiomatic items when appropriate, despite occasional inaccuracies in word choice and collocation. Occasional errors in spelling and/or word formation may occur, but have minimal impact on communication.",
      },
      7: {
        page: 7,
        proof: "verified",
        cn: "词汇资源足以支持一定的灵活性与精确度；使用较少见和／或习语表达有一定能力；对语体与搭配有意识，但仍有不当之处；拼写与／或构词仅有少量错误，且不影响整体清晰度。",
        en: "The resource is sufficient to allow some flexibility and precision. There is some ability to use less common and/or idiomatic items. An awareness of style and collocation is evident, though inappropriacies occur. There are only a few errors in spelling and/or word formation and they do not detract from overall clarity.",
      },
      6: {
        page: 8,
        proof: "verified",
        cn: "词汇资源总体足够且适合任务；尽管词汇面较窄或选词不够精确，大意仍总体清楚；若写作者敢于冒险，会使用更广的词汇，但不准确／不恰当的程度也更高；拼写与／或构词有一些错误，但不妨碍交流。",
        en: "The resource is generally adequate and appropriate for the task. The meaning is generally clear in spite of a rather restricted range or a lack of precision in word choice. If the writer is a risk-taker, there will be a wider range of vocabulary used but higher degrees of inaccuracy or inappropriacy. There are some errors in spelling and/or word formation, but these do not impede communication.",
      },
    },
    checks: [
      "用词是否准确、得体：这个词的语体（正式 / 口语）适合学术写作吗？",
      "搭配是否可靠：动词与名词、形容词与名词的搭配是否地道？",
      "是否避免重复：同一个关键词是否在相邻句子里反复出现？",
      "拼写与构词是否正确：名词单复数、词性变化、派生词是否写对？",
    ],
  };

  var GRA2 = {
    id: "GRA", abbr: "GRA",
    nameEn: "Grammatical Range and Accuracy", nameZh: "语法多样性与准确性",
    focus: "句式结构是否多样、复杂句是否准确、语法与标点错误是否影响理解。",
    bothTasks: true,
    defEn: DEF.GRA,
    bands: {
      8: {
        page: 7,
        proof: "verified",
        cn: "广泛的结构得到灵活、准确的使用；大多数句子无错，标点管理良好；偶发的非系统性错误与不当之处对交流影响极小。",
        en: "A wide range of structures is flexibly and accurately used. The majority of sentences are error-free, and punctuation is well managed. Occasional, non-systematic errors and inappropriacies occur, but have minimal impact on communication.",
      },
      7: {
        page: 7,
        proof: "verified",
        cn: "使用多种复杂结构，具备一定灵活性与准确性；语法与标点总体控制良好，无错句频繁出现；可能仍有少量语法错误持续存在，但不妨碍交流。",
        en: "A variety of complex structures is used with some flexibility and accuracy. Grammar and punctuation are generally well controlled, and error-free sentences are frequent. A few errors in grammar may persist, but these do not impede communication.",
      },
      6: {
        page: 8,
        proof: "verified",
        cn: "简单句与复杂句混用，但灵活性有限；复杂结构例句的准确度不及简单结构；语法与标点会出现错误，但很少妨碍交流。",
        en: "A mix of simple and complex sentence forms is used but flexibility is limited. Examples of more complex structures are not marked by the same level of accuracy as in simple structures. Errors in grammar and punctuation occur, but rarely impede communication.",
      },
    },
    checks: [
      "句式是否有变化：是否通篇都是主谓宾短句，或通篇强行塞从句？",
      "复杂句是否准确：定语从句、状语从句、非谓语结构是否用对？",
      "语法与标点是否准确：主谓一致、时态、冠词、逗号与句号是否可靠？",
      "错误是否影响理解：读者是否需要回读才能明白句意？",
    ],
  };

  /* =====================================================================
     Task 1 · 学术类小作文（评分表 PDF 第 3–4 页：Band 9–7 在第 3 页，6–5 在第 4 页）
     注意：May 2023 版 Task 1 与 Task 2 的 CC / LR / GRA 措辞有细微差别，
     此处按各自任务的评分表逐字摘录，不互相套用。
     ===================================================================== */
  var TA = {
    id: "TA", abbr: "TA",
    nameEn: "Task Achievement", nameZh: "任务完成",
    focus: "是否选取并突出重要特征、是否给出清楚的 Overview、数据描述与比较是否准确。",
    taskOnly: "T1",
    academicOnly: true,
    defEn: DEF.TA,
    bands: {
      8: {
        page: 3,
        proof: "verified",
        cn: "回应恰当、相关且充分地涵盖任务的全部要求；（学术类）关键特征选取娴熟，呈现、突出与图示清晰；内容可能偶有遗漏或失误。",
        en: "The response covers all the requirements of the task appropriately, relevantly and sufficiently. (Academic) Key features are skilfully selected, and clearly presented, highlighted and illustrated. There may be occasional omissions or lapses in content.",
      },
      7: {
        page: 3,
        proof: "verified",
        cn: "回应涵盖任务要求；内容相关、准确，可能有少量遗漏或失误；格式恰当；（学术类）所选取的关键特征得到覆盖并清楚突出，但在举例说明／扩展上可以更充分或更恰当；（学术类）给出清楚的概述，数据得到恰当归类，主要趋势或差异得到识别。",
        en: "The response covers the requirements of the task. The content is relevant and accurate there may be a few omissions or lapses. The format is appropriate. (Academic) Key features which are selected are covered and clearly highlighted but could be more fully or more appropriately illustrated or extended. (Academic) It presents a clear overview, the data are appropriately categorised, and main trends or differences are identified.",
      },
      6: {
        page: 4,
        proof: "verified",
        cn: "回应聚焦任务要求，并使用适当的格式；（学术类）所选取的关键特征得到覆盖并适当突出；尝试给出相关概述；信息选取与支撑恰当，并使用了数字／数据；在细节处或举例扩展要点时，可能出现不相关、不恰当或不准确的信息；部分细节可能缺失（或过多），需要进一步扩展或说明。",
        en: "The response focuses on the requirements of the task and an appropriate format is used. (Academic) Key features which are selected are covered and adequately highlighted. A relevant overview is attempted. Information is appropriately selected and supported using figures/data. Some irrelevant, inappropriate or inaccurate information may occur in areas of detail or when illustrating or extending the main points. Some details may be missing (or excessive) and further extension or illustration may be needed.",
      },
    },
    checks: [
      "是否选取并突出了重要特征（而不是逐条抄数据）？",
      "是否给出了清楚的 Overview（数据恰当归类，识别主要趋势或差异）？",
      "数据比较与描述是否准确（单位、年份、最高最低、倍数、差值）？",
      "是否出现与图表不符的数字，或与任务无关的推测原因？",
    ],
  };

  var CC1 = {
    id: "CC", abbr: "CC",
    nameEn: "Coherence and Cohesion", nameZh: "连贯与衔接",
    focus: "信息与观点是否按逻辑组织、衔接是否自然得体。",
    bothTasks: true,
    defEn: DEF.CC,
    bands: {
      8: {
        page: 3,
        proof: "verified",
        cn: "文意可以轻松跟随；信息与观点按逻辑排序，衔接处理良好；连贯或衔接可能偶有失误；分段使用充分且恰当。",
        en: "The message can be followed with ease. Information and ideas are logically sequenced, and cohesion is well managed. Occasional lapses in coherence or cohesion may occur. Paragraphing is used sufficiently and appropriately.",
      },
      7: {
        page: 3,
        proof: "verified",
        cn: "信息与观点按逻辑组织，全文推进清晰，可能偶有少量失误；包括指代与替换在内的多种衔接手段使用灵活，但存在一些不准确或使用过度／不足。",
        en: "Information and ideas are logically organised and there is a clear progression throughout the response. A few lapses may occur. A range of cohesive devices including reference and substitution is used flexibly but with some inaccuracies or some over/under use.",
      },
      6: {
        page: 4,
        proof: "verified",
        cn: "信息与观点总体安排连贯，整体推进清晰；衔接手段有一定效果，但句内或句间的衔接可能因误用、过度使用或遗漏而显得有误或机械；指代与替换的使用可能缺乏灵活性或清晰度，造成一些重复或错误。",
        en: "Information and ideas are generally arranged coherently and there is a clear overall progression. Cohesive devices are used to some good effect but cohesion within and/or between sentences may be faulty or mechanical due to misuse, overuse or omission. The use of reference and substitution may lack flexibility or clarity and result in some repetition or error",
      },
    },
    checks: [
      "段落推进是否合理：信息是否按逻辑排序？",
      "连接是否自然：是否靠内容逻辑推进，而不是堆砌连接词？",
      "指代与替换是否清晰：this、they、such a trend 等是否指向明确？",
      "开头 Overview 与细节的比例是否得当？",
    ],
  };

  var LR1 = {
    id: "LR", abbr: "LR",
    nameEn: "Lexical Resource", nameZh: "词汇资源",
    focus: "词汇资源是否足够、选词是否准确得体、搭配与拼写是否可靠。",
    bothTasks: true,
    defEn: DEF.LR,
    bands: {
      8: {
        page: 3,
        proof: "verified",
        cn: "任务范围内的词汇资源面广，流畅、灵活地用于表达精确含义；能娴熟使用不常见和／或习语表达（在合适时），尽管选词与搭配偶有不准；拼写与／或构词偶有错误，但对交流影响极小。",
        en: "A wide resource is fluently and flexibly used to convey precise meanings within the scope of the task. There is skilful use of uncommon and/or idiomatic items when appropriate, despite occasional inaccuracies in word choice and collocation. Occasional errors in spelling and/or word formation may occur, but have minimal impact on communication.",
      },
      7: {
        page: 3,
        proof: "verified",
        cn: "词汇资源足以支持一定的灵活性与精确度；使用较少见和／或习语表达有一定能力；对语体与搭配有意识，但仍有不当之处；拼写与／或构词仅有少量错误，且不影响整体清晰度。",
        en: "The resource is sufficient to allow some flexibility and precision. There is some ability to use less common and/or idiomatic items. An awareness of style and collocation is evident, though inappropriacies occur. There are only a few errors in spelling and/or word formation, and they do not detract from overall clarity.",
      },
      6: {
        page: 4,
        proof: "verified",
        cn: "词汇资源总体足够且适合任务；尽管词汇面较窄或选词不够精确，大意仍总体清楚；若写作者敢于冒险，会使用更广的词汇，但不准确／不恰当的程度也更高；拼写与／或构词有一些错误，但不妨碍交流。",
        en: "The resource is generally adequate and appropriate for the task. The meaning is generally clear in spite of a rather restricted range or a lack of precision in word choice. If the writer is a risk-taker, there will be a wider range of vocabulary used but higher degrees of inaccuracy or inappropriacy. There are some errors in spelling and/or word formation, but these do not impede communication.",
      },
    },
    checks: [
      "用词是否准确、得体：这个词的语体（正式 / 口语）适合图表写作吗？",
      "是否使用了图表写作的高频词（increase, decline, account for, the majority of）？",
      "是否避免重复：同一个关键词是否在相邻句子里反复出现？",
      "拼写与构词是否正确：名词单复数、词性变化、派生词是否写对？",
    ],
  };

  var GRA1 = {
    id: "GRA", abbr: "GRA",
    nameEn: "Grammatical Range and Accuracy", nameZh: "语法多样性与准确性",
    focus: "句式结构是否多样、复杂句是否准确、语法与标点错误是否影响理解。",
    bothTasks: true,
    defEn: DEF.GRA,
    bands: {
      8: {
        page: 3,
        proof: "verified",
        cn: "任务范围内的广泛结构得到灵活、准确的使用；大多数句子无错，标点管理良好；偶发的非系统性错误与不当之处对交流影响极小。",
        en: "A wide range of structures within the scope of the task is flexibly and accurately used. The majority of sentences are error-free, and punctuation is well managed. Occasional, non-systematic errors and inappropriacies occur, but have minimal impact on communication.",
      },
      7: {
        page: 3,
        proof: "verified",
        cn: "使用多种复杂结构，具备一定灵活性与准确性；语法与标点总体控制良好，无错句频繁出现；可能仍有少量语法错误持续存在，但不妨碍交流。",
        en: "A variety of complex structures is used with some flexibility and accuracy. Grammar and punctuation are generally well controlled, and error-free sentences are frequent. A few errors in grammar may persist, but these do not impede communication.",
      },
      6: {
        page: 4,
        proof: "verified",
        cn: "简单句与复杂句混用，但灵活性有限；复杂结构例句的准确度不及简单结构；语法与标点会出现错误，但很少妨碍交流。",
        en: "A mix of simple and complex sentence forms is used but flexibility is limited. Examples of more complex structures are not marked by the same level of accuracy as in simple structures. Errors in grammar and punctuation occur, but rarely impede communication",
      },
    },
    checks: [
      "句式是否有变化：是否通篇都是主谓宾短句，或通篇强行塞从句？",
      "图表常用结构是否可靠：while / whereas 对比句、定语从句、there be 句型？",
      "语法与标点是否准确：主谓一致、时态、冠词、逗号与句号是否可靠？",
      "错误是否影响理解：读者是否需要回读才能明白句意？",
    ],
  };

  window.BAND_DESCRIPTORS = {
    meta: meta,
    sources: sources,
    rules: rules,
    weightNote: weightNote,

    focusBands: [6, 7, 8],
    bandRange: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],

    tasks: {
      T2: {
        id: "T2",
        label: "Task 2 · 大作文",
        labelShort: "Task 2",
        en: "IELTS Writing Task 2",
        minWords: 250,
        minutes: 40,
        weight: "2/3",
        intro: "议论文写作：针对一个观点、问题或议题表明立场并展开论证。",
        firstDimName: "Task Response（TR）",
        tablePages: "评分表 PDF 第 7–9 页",
        dims: [TR, CC2, LR2, GRA2],
      },
      T1: {
        id: "T1",
        label: "Task 1 · 学术类小作文",
        labelShort: "Task 1",
        en: "IELTS Writing Task 1 · Academic",
        minWords: 150,
        minutes: 20,
        weight: "1/3",
        intro: "学术类图表写作：描述并比较数据、流程或地图信息，不需要表达个人观点。",
        firstDimName: "Task Achievement（TA）",
        tablePages: "评分表 PDF 第 3–5 页",
        dims: [TA, CC1, LR1, GRA1],
      },
    },
  };
})();
