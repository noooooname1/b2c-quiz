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
    analysis: "错误。亚马逊最多可上传 9 张商品图片（前台通常展示约 7 张，若含视频会占用槽位），第一张为主图；而速卖通主图图库上限为 6 张。不能笼统地说两个平台都可以上传 9 张。"
  },
  {
    id: 36, type: "judge", score: 1.5, topic: "标题规范",
    flag: "outdated", flagNote: "2026 年亚马逊标题规则已重大更新：主标题上限收紧为 75 字符，新增 125 字符「商品亮点 Item Highlights」，两者合计 200 字符。无论旧规还是新规，本题都判错（B）。",
    stem: "Amazon平台商品标题建议100~128个字符。",
    options: ["对", "错"], answer: "B",
    analysis: "错误。128 字符是速卖通旧版标题常见的字符上限，不是亚马逊的标准。\n• 传统亚马逊规则：标题上限为 200 字符；\n• 2026 现行新规：大多数非媒体类目主标题（Item Name）已限制在 75 字符以内（含空格），另新增可搜索的「商品亮点（Item Highlights）」字段（125 字符），合计仍为 200 字符。\n因此无论按旧规还是新规，“建议 100~128 个字符”均不正确，选 B（错）。"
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
    analysis: "正确。速卖通/阿里系的 DSR 确实从商品描述准确性（描述相符）、卖家的沟通质量及回应速度（服务态度）、物流服务质量（发货/物流）三个维度评价。（拓展：eBay 的 DSR 为 4 项，亚马逊主要使用 ODR、迟发率、有效追踪率及 Feedback 等体系。）"
  },
  {
    id: 39, type: "judge", score: 1.5, topic: "标题优化",
    stem: "材质：cotton blend；装饰：pearl，stripe；风格：casual；袖长：half sleeve 以上都属于速卖通产品标题的属性词。",
    options: ["对", "错"], answer: "A",
    analysis: "正确。材质（棉混纺）、装饰（珍珠、条纹）、风格（休闲）、袖长（五分袖）都是描述产品自身特征的词，属于标题中的属性词。"
  },
  {
    id: 40, type: "judge", score: 1.5, topic: "数据指标",
    flag: "typo", flagNote: "原卷题干笔误：前面写 GMV 为 109737 美元，后面公式却写成 109373（但无论哪个数字，客单价公式都算反且错用了 UV）。",
    stem: "6月4日某跨境店铺UV是41783，支付访客数是1053，GMV是109737美元，则可以计算出支付转化率为2.52%，客单价为41783/109373*100%。",
    options: ["对", "错"], answer: "B",
    analysis: "错误。前半句支付转化率 = 1053 ÷ 41783 ≈ 2.52%，计算正确；但后半句客单价公式完全错误：客单价 = GMV ÷ 支付买家数 = 109737 ÷ 1053 ≈ 104.21 美元（不是用 UV 除以 GMV 再乘 100%，且原卷此处还把 109737 误写成了 109373）。因此整句判错，选 B。"
  },
  {
    id: 41, type: "judge", score: 1.5, topic: "商品主图",
    stem: "亚马逊主图中的产品最好是占据图片大约70%左右的空间，有些类目允许有模特（如Apparel、内衣、袜子），而且只能使用真人模特。",
    options: ["对", "错"], answer: "B",
    analysis: "错误。亚马逊官方要求主图中商品必须占据至少 85% 的画面空间（而非 70%）。模特规则方面：成人服装类主图须由站立的真人模特穿着展示，严禁假人/人体模型/衣架及幽灵模特；但儿童/婴儿服装及多件装反而禁止用模特、需平铺展示（使用 AI 生成模特还需按规范标注元数据）。因此整句判错，选 B。"
  },
  {
    id: 42, type: "judge", score: 1.5, topic: "平台佣金",
    flag: "typo", flagNote: "原卷句末多了一个顿号“、”。",
    stem: "主流跨境平台中亚马逊的平台佣金最少，都为30%、",
    options: ["对", "错"], answer: "B",
    analysis: "错误。亚马逊销售佣金（Referral Fee）按商品类目收取：绝大多数标准类目为 15%，消费电子/电脑等部分类目为 8%，服装等按价格段收 5%～17%，亚马逊设备配件为 45%。并非统一 30%，也不是主流平台中“最少”的。选 B（错）。"
  }
]);
