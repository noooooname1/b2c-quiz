/* 判断题：第 33～42 题 */
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    id: 33, type: "judge", score: 1.5, topic: "标题规范",
    stem: "Amazon标题不得使用主观性评价用语，如Hot Item，Best seller。",
    options: ["对", "错"], answer: "A",
    analysis: "正确。亚马逊标题规范禁止使用主观性、评价性用语（如 Hot Item、Best Seller、Free Shipping 等），避免夸大宣传和误导买家。"
  },
  {
    id: 34, type: "judge", score: 1.5, topic: "客户管理",
    stem: "客户分类RFM模型中，F是指消费频次。",
    options: ["对", "错"], answer: "A",
    analysis: "正确。RFM 模型中：R=Recency（最近一次消费时间间隔）、F=Frequency（消费频次）、M=Monetary（消费金额）。"
  },
  {
    id: 35, type: "judge", score: 1.5, topic: "商品发布",
    stem: "亚马逊和速卖通平台可以上传9张商品图片，其中第一张为主图。",
    options: ["对", "错"], answer: "B",
    analysis: "错误。亚马逊最多可上传 9 张商品图片，第一张为主图；而速卖通要求上传 6 张产品主图。不能笼统地说两个平台都可以上传 9 张。"
  },
  {
    id: 36, type: "judge", score: 1.5, topic: "标题规范",
    stem: "Amazon平台商品标题建议100~128个字符。",
    options: ["对", "错"], answer: "B",
    analysis: "错误。亚马逊商品标题通常以 200 字符为上限，官方建议标题简洁、把品牌、核心词与关键属性前置；“100~128 个字符”不是亚马逊的标题建议（128 字符是速卖通标题常见的字符上限）。另外，2026 年 7 月起部分站点的新规将标题上限定为 75 字符。"
  },
  {
    id: 37, type: "judge", score: 1.5, topic: "定价策略",
    stem: "上架价格又称折后价，DP(Discount Price)，指产品在跨境店铺折扣下显示的价格。",
    options: ["对", "错"], answer: "B",
    analysis: "错误。上架价格是 LP（List Price）；DP（Discount Price）才是折后价/销售价，指产品在店铺折扣下显示的价格。题干把 LP 与 DP 混淆了。"
  },
  {
    id: 38, type: "judge", score: 1.5, topic: "店铺评分DSR",
    stem: "店铺DSR（Detailed Seller Ratings）评分，即卖家服务评级系统评分，是买家从产品描述的准确性、沟通质量及回应速度、物流服务质量三个方面做出评价。",
    options: ["对", "错"], answer: "A",
    analysis: "正确。DSR 是买家对店铺的三项服务评分：商品描述准确性（描述相符）、卖家的沟通质量及回应速度（服务态度）、物流服务质量（发货/物流），综合形成店铺评分。"
  },
  {
    id: 39, type: "judge", score: 1.5, topic: "标题优化",
    stem: "材质：cotton blend；装饰：pearl，stripe；风格：casual；袖长：half sleeve 以上都属于速卖通产品标题的属性词。",
    options: ["对", "错"], answer: "A",
    analysis: "正确。材质（棉混纺）、装饰（珍珠、条纹）、风格（休闲）、袖长（五分袖）都是描述产品自身特征的词，属于标题中的属性词。"
  },
  {
    id: 40, type: "judge", score: 1.5, topic: "数据指标",
    stem: "6月4日某跨境店铺UV是41783，支付访客数是1053，GMV是109737美元，则可以计算出支付转化率为2.52%，客单价为41783/109373*100%。",
    options: ["对", "错"], answer: "B",
    analysis: "错误。支付转化率 = 1053 ÷ 41783 ≈ 2.52%，这半句正确；但客单价 = GMV ÷ 支付买家数 = 109737 ÷ 1053 ≈ 104.2 美元（不是用 UV 与 GMV 相除），题干客单价公式错误。因此整句判断为错。"
  },
  {
    id: 41, type: "judge", score: 1.5, topic: "商品主图",
    stem: "亚马逊主图中的产品最好是占据图片大约70%左右的空间，有些类目允许有模特（如Apparel、内衣、袜子），而且只能使用真人模特。",
    options: ["对", "错"], answer: "B",
    analysis: "错误。亚马逊要求主图中商品应占据图片约 85% 的面积（不是 70%）；服装类目可以由真人模特穿着展示，但不要展示人体模型。"
  },
  {
    id: 42, type: "judge", score: 1.5, topic: "平台佣金",
    stem: "主流跨境平台中亚马逊的平台佣金最少，都为30%。",
    options: ["对", "错"], answer: "B",
    analysis: "错误。亚马逊的平台佣金（销售佣金）按商品类目收取，多数类目在 8%～15% 左右，并非统一为 30%，也不能说它是主流平台中“最少”的。"
  }
]);
