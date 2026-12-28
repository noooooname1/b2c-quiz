/* 多选题（二）：第 28、29、30、31、32 题 */
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    id: 28, type: "multiple", score: 1.5, topic: "定价策略",
    stem: "跨境商品价格一般有（　）三种。",
    options: ["LP(List Price)", "DP(Discount Price)", "commission", "OP(Order Price)"],
    answer: "ABD",
    analysis: "跨境商品通常有三种价格：LP（List Price，上架价/原价）、DP（Discount Price，折后价/销售价）、OP（Order Price，成交价/买家最终支付价）。commission 是平台佣金，不属于商品价格类型。故选 ABD。"
  },
  {
    id: 29, type: "multiple", score: 1.5, topic: "定价策略",
    stem: "成本导向定价法下，跨境产品价格主要受到（　）等的影响。",
    options: ["利润", "成本", "费用", "平台佣金"],
    answer: "ABCD",
    analysis: "成本导向定价以产品成本为基础，再加上运营费用、平台佣金及预期利润来确定售价，因此成本、费用、平台佣金和利润都会影响最终价格。故选 ABCD。"
  },
  {
    id: 30, type: "multiple", score: 1.5, topic: "商品卖点FABE",
    flag: "disputed", flagNote: "疑似原卷出题瑕疵：标准 FABE 中 E = Evidence（证据），B = Benefit（利益）。本题选项 B/C/D 更像利益（B）的表述，暂按原卷多选口径给 BCD，建议考前向老师核实！",
    stem: "FABE法则中，E指的是（　）。",
    options: ["发挥的功能", "提升的成效", "产生的功效", "解决的问题"],
    answer: "BCD",
    analysis: "标准 FABE 法则中：\n• F = Feature（特征/属性/功能）\n• A = Advantage（优势）\n• B = Benefit（利益，给客户带来的实际好处）\n• E = Evidence（证据/证明，如质检报告、认证、案例、评价等）\n本题疑似原卷把 B（利益）与 E（证据）混淆：A“发挥的功能”对应 F，而 B/C/D 都是效果/利益层面的表述，按老题库多选口径暂选 BCD。考试如遇此题建议结合课堂PPT或老师口径确认。"
  },
  {
    id: 31, type: "multiple", score: 1.5, topic: "选品",
    stem: "以下属于跨境电商站内选品的渠道有（　）。",
    options: ["参考竞品店铺选品", "亚马逊的热卖榜单选品", "细分类目选品", "参考评论选品"],
    answer: "ABCD",
    analysis: "平台站内选品渠道包括：参考平台热卖榜单（如 Best Sellers）、细分类目、买家评论，以及平台上同行/竞品店铺等，四项都属于站内渠道。故选 ABCD。"
  },
  {
    id: 32, type: "multiple", score: 1.5, topic: "FBA物流",
    stem: "亚马逊FBA物流费用包括（　）。",
    options: ["库存仓储费", "退货处理费", "订单配送费", "移除订单费"],
    answer: "ABCD",
    analysis: "FBA 费用包括库存仓储费（月度/长期仓储费）、订单配送费（履约费）、移除订单费和退货处理费等，此外还可能有计划外服务费。四项均属于 FBA 物流费用。故选 ABCD。"
  }
]);
