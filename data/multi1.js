/* 多选题（一）：第 23、24、25、26、27 题 */
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    id: 23, type: "multiple", score: 1.5, topic: "商品分类",
    stem: "按照规格的统一性，跨境电商商品可以分为（　）",
    options: ["标品", "爆品", "非标品", "主营商品"],
    answer: "AC",
    analysis: "按规格的统一性，商品分为标品（规格标准化、SKU 统一，如手机、标准配件）和非标品（款式、尺码、花色等非标准化，如服装）。爆品、主营商品是按销量表现或经营角色划分的概念。故选 AC。"
  },
  {
    id: 24, type: "multiple", score: 1.5, topic: "广告推广",
    stem: "亚马逊站内广告包括（　）。",
    options: [
      "FB的图片广告",
      "卖家品牌的头条、LOGO的品牌广告",
      "带“Sponsored”的商品推广广告",
      "展示在相关商品页面购物车下的展示广告"
    ],
    answer: "BCD",
    analysis: "Facebook 图片广告属于站外引流，不是亚马逊站内广告。B 属于品牌推广/品牌旗舰店入口，C 是带“Sponsored”标识的商品推广（Sponsored Products），D 是展示型推广（Sponsored Display，展示在商品页面等位置）——三项都是亚马逊站内广告。故选 BCD。"
  },
  {
    id: 25, type: "multiple", score: 1.5, topic: "跨境物流",
    stem: "跨境物流主要有（　）形式。",
    options: ["海外仓", "商业快递", "专线物流", "邮政物流"],
    answer: "ABCD",
    analysis: "跨境物流的主要形式包括邮政物流（邮政小包/e邮宝等）、商业快递（DHL、UPS、FedEx 等）、专线物流（集中清关、定点运输）以及海外仓（头程运输 + 海外仓储配送）。故选 ABCD。"
  },
  {
    id: 26, type: "multiple", score: 1.5, topic: "促销活动",
    stem: "亚马逊自主促销（Promotion）包括（　）。",
    options: [
      "买赠（Buy One Get One）",
      "满减及折扣（Percentage Off）",
      "抽奖（Giveaway）",
      "免运费（Free Shipping）"
    ],
    answer: "ABCD",
    analysis: "亚马逊卖家自主设置的促销工具包括买一送一（Buy One Get One）、满减及折扣（Percentage Off）、抽奖（Giveaway）和免运费（Free Shipping）等，均属于卖家自主促销（区别于平台大促）。故选 ABCD。"
  },
  {
    id: 27, type: "multiple", score: 1.5, topic: "竞品分析",
    stem: "广义上的竞品包括（　）。",
    options: ["间接竞争品", "替代品", "直接竞争品", "跨界参照品"],
    answer: "ABCD",
    analysis: "广义的竞品既包括满足同类需求的直接竞争品，也包括间接竞争品、替代品（不同品类但解决同一需求）以及可跨界借鉴的参照品。故选 ABCD。"
  }
]);
