/* V0.2D 小作文保底体系学习资料数据：由 tools/extract_v02d.py 从
   01-原始数据/小作文保底体系学习资料/小作文保底体系_学习资料/Task1_小作文保底体系_学习版.md 只读切片生成。
   所有正文字符串（模板、使用说明、范文、九步操作、成句）均为源文件逐字切片，
   页面生成的章节标题 / 步骤标题 / 图片说明以独立字段分层保存，不混入正文。 */
window.TASK1_METHOD = {
  "meta": {
    "id": "T1-METHOD-01",
    "name": "小作文保底写作体系",
    "name_en": "Task 1 · Writing Method Guide",
    "learning_type": "保底写作体系 · 方法学习",
    "learning_type_en": "Writing Method Guide (Method Learning)",
    "not_type": "固定背诵型模板（Memorisation Template）",
    "nav_label": "小作文模板",
    "source_md": "01-原始数据/小作文保底体系学习资料/小作文保底体系_学习资料/Task1_小作文保底体系_学习版.md",
    "source_pdf": "01-原始数据/小作文保底模板.pdf",
    "source_pdf_status": "未在当前原始数据目录中找到，待补充原件后进行终校核对",
    "md_head_note": [
      "**资料类型**：Task 1 · 方法理解型学习资料（非必背固定模板）",
      "**来源**：《小作文保底模板.pdf》，共 7 页",
      "**整理原则**：原始英文模板、中文讲解、完整例文、操作步骤及数据数值均不修改。仅增加 Markdown 章节标题、图表图片链接和来源定位；将 PDF 排版产生的跨行断句合并为自然段。",
      "**图片路径**：`assets/动态图_原题线图.png`、`assets/静态图_原题柱状图.png`。请与本文件一起存放。",
      "**重要提醒**：资料中的分数预期、适用范围及部分句子均是原作者讲解，不代表已经独立核实；原文内容按要求完整保留。若有疑问，应另建校对清单，不能直接改写本文件。"
    ],
    "chapters": [
      {
        "no": "01",
        "title": "前言与使用定位",
        "en": "Introduction & Positioning",
        "route": "t1-template/intro"
      },
      {
        "no": "02",
        "title": "原始保底模板",
        "en": "Original Fallback Template",
        "route": "t1-template/original-template"
      },
      {
        "no": "03",
        "title": "使用说明与写作流程",
        "en": "Usage & Writing Flow",
        "route": "t1-template/usage"
      },
      {
        "no": "04",
        "title": "动态图：线图示范",
        "en": "Dynamic Chart · Line Graph",
        "route": "t1-template/case/dynamic"
      },
      {
        "no": "05",
        "title": "静态图：柱状图示范",
        "en": "Static Chart · Bar Chart",
        "route": "t1-template/case/static"
      }
    ]
  },
  "intro": {
    "facts": [
      "背诵量：150 words",
      "推荐背诵时间：1h"
    ],
    "intro_label": "前言：",
    "paragraphs": [
      "这是保底体系，不是首选，他只能解决百分之八十的数据类。如果想要完整的小作文解决思路，请看句子库体系！",
      "这个的思路就是用一套固定的框架，不需要你自己去研究数据或者句式，直接套用，可以稳定在一个6+的安全分数，但你一定要会用才可以"
    ]
  },
  "template": {
    "lead": "你可以先研究下模板：",
    "paragraphs": [
      "The graph provided illustrates the specific circumstances of xxx.",
      "Generally, it is abundantly clear that compared to B, A consistently demonstrates higher levels of xxx, indicating relative superiority. Additionally, it is worth noting that the dataset demonstrates a sustained upward/downward trend in C, suggesting an instability throughout the period. (while D was relatively high, E stood distinctly at a lower level.)",
      "Upon closer examination towards the data, several specific figures stand out. The statistics reveal that A reached xxx, and then increased/decreased from xxx to xxx. (The statistics reveal that A reached xxx, and it outpaced B by xxx.) Furthermore, it is both clear and noteworthy that C is double that of D. In addition, the data for E, F, and F were xxx, xxx, and xxx, respectively. Moreover, the statistics for H were significantly higher/lower than those for I by a margin of xxx. Finally, the highest recorded value for J was xxx, while the lowest figure stood at xxx."
    ],
    "notes": [
      "如果是动态图，也就是带有时间变化的图，直接删掉括号",
      "如果是静态图，也就是不带时间变化的，用括号的句子替换前面的内容即可"
    ],
    "full_text": "The graph provided illustrates the specific circumstances of xxx.\n\nGenerally, it is abundantly clear that compared to B, A consistently demonstrates higher levels of xxx, indicating relative superiority. Additionally, it is worth noting that the dataset demonstrates a sustained upward/downward trend in C, suggesting an instability throughout the period. (while D was relatively high, E stood distinctly at a lower level.)\n\nUpon closer examination towards the data, several specific figures stand out. The statistics reveal that A reached xxx, and then increased/decreased from xxx to xxx. (The statistics reveal that A reached xxx, and it outpaced B by xxx.) Furthermore, it is both clear and noteworthy that C is double that of D. In addition, the data for E, F, and F were xxx, xxx, and xxx, respectively. Moreover, the statistics for H were significantly higher/lower than those for I by a margin of xxx. Finally, the highest recorded value for J was xxx, while the lowest figure stood at xxx."
  },
  "usage": {
    "lead": "使用说明：",
    "steps": [
      {
        "no": 1,
        "title": "提取题目核心信息",
        "lines": [
          "第一段照抄题目动词后的东西，直接写完"
        ]
      },
      {
        "no": 2,
        "title": "判断动态图或静态图",
        "lines": [
          "然后判断动态静态"
        ]
      },
      {
        "no": 3,
        "title": "比较两组数据高低",
        "lines": [
          "先选择两组数据，比较谁高谁低，然后写第二段第一句话"
        ]
      },
      {
        "no": 4,
        "title": "描述变化趋势或静态差异",
        "lines": [
          "动态选一组数据上升或者下降，写第二段第二句话",
          "静态则仍然选择两组数据，比较高低，写第二段第二句话"
        ]
      },
      {
        "no": 5,
        "title": "选择具体数字与后续对比",
        "lines": [
          "然后先选一组数据的第一个数字，动态写他后续上升下降的情况，静态则写他后续和其他数据的对比"
        ]
      },
      {
        "no": 6,
        "title": "寻找倍数关系",
        "lines": [
          "然后找两个有倍数关系的数据"
        ]
      },
      {
        "no": 7,
        "title": "罗列三项数据",
        "lines": [
          "再罗列三个数据"
        ]
      },
      {
        "no": 8,
        "title": "比较差值",
        "lines": [
          "然后说谁比谁高多少"
        ]
      },
      {
        "no": 9,
        "title": "描述最大值与最小值",
        "lines": [
          "最后选一组数据聊他的最大最小值"
        ]
      }
    ],
    "closing": "直接轻松写完",
    "full_text": "使用说明：\n\n第一段照抄题目动词后的东西，直接写完\n\n然后判断动态静态\n\n——————————————————————\n\n先选择两组数据，比较谁高谁低，然后写第二段第一句话\n\n动态选一组数据上升或者下降，写第二段第二句话\n\n静态则仍然选择两组数据，比较高低，写第二段第二句话\n\n——————————————————————\n\n然后先选一组数据的第一个数字，动态写他后续上升下降的情况，静态则写他后续和其他数据的对比\n\n然后找两个有倍数关系的数据\n\n再罗列三个数据\n\n然后说谁比谁高多少\n\n最后选一组数据聊他的最大最小值\n\n直接轻松写完"
  },
  "cases": {
    "dynamic": {
      "title": "题目一：线图（动态图）",
      "image": "assets/task1_dynamic_linegraph.png",
      "image_original": "01-原始数据/小作文保底体系学习资料/小作文保底体系_学习资料/assets/动态图_原题线图.png",
      "image_caption": "动态图原题线图（自原始 PDF 提取的嵌入图像，未重绘）",
      "figure_notes": [],
      "essay_lead": [
        "具体操作示范",
        "题目一：线图（动态图）"
      ],
      "essay": [
        "The graph provided illustrates the specific circumstances of the percentage of households with different kinds of technology in the US between 1995 and 1999.",
        "Generally, it is abundantly clear that compared to computer, washing machine consistently demonstrates higher levels of percentage, indicating relative superiority. Additionally, it is worth noting that the dataset demonstrates a sustained upward trend in phone, suggesting an instability throughout the period.",
        "Upon closer examination towards the data, several specific figures stand out. The statistics reveal that washing machine reached 60% in 1995, and then increased from 60% to 80% in 1999. Furthermore, it is both clear and noteworthy that washing machine in 1999 is double that of DVD player. In addition, the data for computer, phone, and Internet in 1999 were 70%, 70%, and 50%, respectively. Moreover, the statistics for washing machine were significantly higher than those for computer by a margin of 10% in 1999. Finally, the highest recorded value for phone was 70%, while the lowest figure stood at 20%."
      ],
      "steps": [
        {
          "no": 1,
          "title": "第一段照抄题目动词后的东西，直接写完",
          "operation": "提取题目中的核心信息“the percentage of households with different kinds of technology in the US”，以及时间“1995 to 1999”。",
          "sentence": "The graph provided illustrates the specific circumstances of the percentage of households with different kinds of technology in the US between 1995 and 1999."
        },
        {
          "no": 2,
          "title": "判断动态静态",
          "operation": "图表有从1995 到1999 的时间跨度，因此是动态图。",
          "sentence": null
        },
        {
          "no": 3,
          "title": "先选择两组数据，比较谁高谁低，然后写第二段第一句话",
          "operation": "观察图表，蓝线（washing machine）全程都在橙线（computer）上方。",
          "sentence": "Generally, it is abundantly clear that compared to computer, washing machine consistently demonstrates higher levels of percentage, indicating relative superiority."
        },
        {
          "no": 4,
          "title": "动态选一组数据上升或者下降，写第二段第二句话",
          "operation": "观察图表，黄线（phone）有一段非常明显的上升趋势。",
          "sentence": "Additionally, it is worth noting that the dataset demonstrates a sustained upward trend in phone, suggesting an instability throughout the period.."
        },
        {
          "no": 5,
          "title": "先选一组数据的第一个数字，动态写他后续上升下降的情况",
          "operation": "选择washing machine，它在1995 年是60%，到1999 年上升到了80%。",
          "sentence": "The statistics reveal that washing machine reached 60% in 1995, and then increased from 60% to 80% in 1999."
        },
        {
          "no": 6,
          "title": "找两个有倍数关系的数据",
          "operation": "观察1999 年的数据，washing machine 是80%，DVD player 是40%，正好是两倍关系。",
          "sentence": "Furthermore, it is both clear and noteworthy that washing machine in 1999 is double that of DVD player."
        },
        {
          "no": 7,
          "title": "再罗列三个数据",
          "operation": "随便挑1999 年的三个数据罗列，比如computer (70%), phone (70%), Internet (50%)。",
          "sentence": "In addition, the data for computer, phone, and Internet in 1999 were 70%, 70%, and 50%, respectively."
        },
        {
          "no": 8,
          "title": "说谁比谁高多少",
          "operation": "在1999 年，washing machine 是80%，computer 是70%，高了10%。",
          "sentence": "Moreover, the statistics for washing machine were significantly higher than those for computer by a margin of 10% in 1999."
        },
        {
          "no": 9,
          "title": "最后选一组数据聊他的最大最小",
          "operation": "选择phone，它的最大值是1999 年的70%，最小值是1995 年的20%。",
          "sentence": "Finally, the highest recorded value for phone was 70%, while the lowest figure stood at 20%."
        }
      ]
    },
    "static": {
      "title": "题目二：柱状图（静态图）",
      "image": "assets/task1_static_barchart.png",
      "image_original": "01-原始数据/小作文保底体系学习资料/小作文保底体系_学习资料/assets/静态图_原题柱状图.png",
      "image_caption": "静态图原题柱状图（自原始 PDF 提取的嵌入图像，未重绘）",
      "figure_notes": [],
      "essay_lead": [
        "题目二：柱状图（静态图）"
      ],
      "essay": [
        "The graph provided illustrates the specific circumstances of the percentages of three groups of Japanese children taking part in four kinds of activities in 2019.",
        "Generally, it is abundantly clear that compared to 5 to 8 years old in watching TV, that of 12 to 16 years old demonstrates higher levels of percentage, indicating relative superiority. Additionally, it is worth noting that while 9 to 11 years old in reading was relatively high, that in playing computer games stood distinctly at a lower level.",
        "Upon closer examination towards the data, several specific figures stand out. The statistics reveal that 5 to 8 years old in watching TV reached 90%, and it outpaced 12 to 16 years old in watching TV by 10%. Furthermore, it is both clear and noteworthy that 5 to 8 years old in watching TV is more than double that of 12 to 16 years old in playing computer games. In addition, the data for 5 to 8 years old in reading, playing computer games, and riding the bike were 65%, 60%, and 65%, respectively. Moreover, the statistics for 12 to 16 years old in riding the bike were significantly higher than those for 9 to 11 years old in riding the bike by a margin of 18%. Finally, the highest recorded value for 5 to 8 years old was 90% in watching TV, while the lowest figure stood at 60% in playing computer games."
      ],
      "steps": [
        {
          "no": 1,
          "title": "第一段照抄题目动词后的东西，直接写完",
          "operation": "提取题目核心信息“the percentages of three groups of Japanese children taking part in four kinds of activities”，以及时间“in 2019”。（注意题目中for 应该是four 的笔误，这里修正为four）。",
          "sentence": "The graph provided illustrates the specific circumstances of the percentages of three groups of Japanese children taking part in four kinds of activities in 2019."
        },
        {
          "no": 2,
          "title": "判断动态静态",
          "operation": "图表只有一个时间点2019 年，没有时间跨度，因此是静态图。",
          "sentence": null
        },
        {
          "no": 3,
          "title": "先选择两组数据，比较谁高谁低，然后写第二段第一句话",
          "operation": "观察图表，5-8 岁看电视（90%）最高，12-16 岁看电视更低。",
          "sentence": "Generally, it is abundantly clear that compared to 5 to 8 years old in watching TV, that of 12 to 16 years old demonstrates higher levels of percentage, indicating relative superiority."
        },
        {
          "no": 4,
          "title": "静态则仍然选择两组数据，比较高低，写第二段第二句话",
          "operation": "对于9-11 岁的，玩游戏比阅读的少。",
          "sentence": "Additionally, it is worth noting that while 9 to 11 years old in reading was relatively high, that in playing computer games stood distinctly at a lower level."
        },
        {
          "no": 5,
          "title": "先选一组数据的第一个数字，静态则写他后续和其他数据的对比",
          "operation": "选择5-8 岁看电视（90%），对比12-16 岁看电视（80%），差值是10%。",
          "sentence": "The statistics reveal that 5 to 8 years old in watching TV reached 90%, and it outpaced 12 to 16 years old in watching TV by 10%."
        },
        {
          "no": 6,
          "title": "找两个有倍数关系的数据",
          "operation": "5-8 岁看电视（90%）和12-16 岁玩电脑游戏（40%），90 是40 的两倍多一点，可以用more than double。",
          "sentence": "Furthermore, it is both clear and noteworthy that 5 to 8 years old in watching TV is more than double that of 12 to 16 years old in playing computer games."
        },
        {
          "no": 7,
          "title": "再罗列三个数据",
          "operation": "罗列5-8 岁在另外三项活动中的数据：阅读（65%），玩电脑游戏（60%），骑自行车（65%）。",
          "sentence": "In addition, the data for 5 to 8 years old in reading, playing computer games, and riding the bike were 65%, 60%, and 65%, respectively."
        },
        {
          "no": 8,
          "title": "说谁比谁高多少",
          "operation": "找一组差值，比如12-16 岁骑自行车（80%）比9-11 岁骑自行车（约62%）高了约18%。",
          "sentence": "Moreover, the statistics for 12 to 16 years old in riding the bike were significantly higher than those for 9 to 11 years old in riding the bike by a margin of 18%."
        },
        {
          "no": 9,
          "title": "最后选一组数据聊他的最大最小",
          "operation": "选择5-8 岁这个群体，它的最大值是看电视（90%），最小值是玩电脑游戏（60%）。",
          "sentence": "Finally, the highest recorded value for 5 to 8 years old was 90% in watching TV, while the lowest figure stood at 60% in playing computer games."
        }
      ]
    }
  }
};
