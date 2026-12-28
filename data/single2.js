/* 单选题（二）：第 10、11、12、13、14、15、16、17 题 */
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    id: 10, type: "single", score: 1, topic: "客户服务",
    stem: "以下属于商品纠纷的是（　）。",
    options: ["邮件回复慢", "商品有瑕疵", "流程繁琐", "客服态度差"],
    answer: "B",
    analysis: "商品纠纷围绕商品本身（质量瑕疵、描述不符、错发漏发等），“商品有瑕疵”属于商品纠纷；邮件回复慢、流程繁琐、客服态度差属于服务体验问题。故选 B。"
  },
  {
    id: 11, type: "single", score: 1, topic: "平台认知",
    flag: "outdated", flagNote: "考试按历史定位选 Wish；注：Wish 近年业务收缩，已于 2024 年被 Qoo10 收购。",
    stem: "以下专注于移动端的跨境电商B2C平台是（　）。",
    options: ["亚马逊", "Wish", "eBay", "AliExpress"],
    answer: "B",
    analysis: "Wish 是以移动端购物起家的跨境电商 B2C 平台，主打移动端、算法推荐和低价商品；亚马逊、eBay、速卖通均为全端平台。（背景补充：Wish 近年已于 2024 年被 Qoo10 收购，但作为教材经典考点仍选 B。）"
  },
  {
    id: 12, type: "single", score: 1, topic: "营销活动",
    stem: "“满30美元优惠1美元”是速卖通（　）活动类型。",
    options: ["满件折", "满立减", "满包邮", "直接折扣"],
    answer: "B",
    analysis: "“满30美元优惠1美元”是达到金额门槛即减金额，属于满立减（满减）。满件折按购买件数设置折扣，直接折扣是单件商品直接打折。故选 B。"
  },
  {
    id: 13, type: "single", score: 1, topic: "选品",
    stem: "如图所示，以下是（　）平台的“Best Seller”页面来查看爆款：",
    image: "assets/q13_bestsellers.png", imageCaption: "题图（原截图裁剪）：Amazon Best Sellers 页面",
    options: ["亚马逊", "ebay", "wish", "速卖通"],
    answer: "A",
    analysis: "截图页面标题为“Amazon Best Sellers”，顶部导航栏有 Departments、Your Amazon.com、Today's Deals、Gift Cards 等亚马逊站点元素，是亚马逊的畅销榜页面，可用于查看爆款。故选 A。"
  },
  {
    id: 14, type: "single", score: 1, topic: "定价策略",
    stem: "店铺周年庆发布一款纪念商品，为回馈消费者，以优惠价格出售，其价格调整策略为（　）。",
    options: ["折让", "招徕定价", "折扣", "特殊事件定价"],
    answer: "D",
    analysis: "店铺周年庆属于特定事件/特殊时机，借此推出纪念商品并以优惠价格回馈消费者，属于特殊事件定价。故选 D。"
  },
  {
    id: 15, type: "single", score: 1, topic: "标题优化",
    stem: "“三段法”制作跨境产品标题，即“核心词+属性词+流量词”的方法，其中（　）一般从产品自身角度出发来挖掘词汇，例如从颜色、长度、材质、功能、款式等方面。",
    options: ["以上都不是", "属性词", "核心词", "流量词"],
    answer: "B",
    analysis: "三段法标题由核心词（产品是什么）、属性词（颜色、长度、材质、功能、款式等自身属性）、流量词（带来搜索流量的热门词/组合词）组成。从产品自身角度挖掘的是属性词。故选 B。"
  },
  {
    id: 16, type: "single", score: 1, topic: "商品详情页",
    stem: "充气冲浪板商品需要消费者自行组装后才能使用，故商品详情页中图片必须包括（　）。",
    options: ["组装流程图", "包装图", "外观图", "场景图"],
    answer: "A",
    analysis: "商品需要消费者自行组装后才能使用，详情页必须提供组装流程图（安装步骤图），帮助买家正确使用，减少售后纠纷。故选 A。"
  },
  {
    id: 17, type: "single", score: 1, topic: "跨境物流",
    stem: "以下可以用E邮宝进行寄递的是（　）。",
    options: [
      "20cm*30cm*50cm,1kg",
      "10cm*10cm*65cm,1kg",
      "10cm*20cm*65cm,2kg",
      "20cm*30cm*40cm,2kg"
    ],
    answer: "D",
    analysis: "E邮宝（ePacket）常规寄递限制：单件重量不超过 2kg；非圆筒包裹长、宽、高之和不超过 90cm，且最长边不超过 60cm。逐项判断：A 三边和 100cm 超限；B 最长边 65cm 超限；C 三边和 95cm 且最长边 65cm 超限；D 三边和 20+30+40=90cm，最长边 40cm，重量 2kg，符合要求。（提示：部分特定路向实务限重会动态调整，但考试按 2kg / 90cm / 60cm 标准。）故选 D。"
  }
]);
