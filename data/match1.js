/* 连线题（一）：第 45、46、47 题 */
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    id: 45, type: "match", score: 8, topic: "跨境术语",
    stem: "B2C跨境KEY WORDS连连看（将第1组英文术语与第2组中文释义配对）",
    left: [
      { key: "1", text: "listing" }, { key: "2", text: "Aliexpress" }, { key: "3", text: "Free shipping" }, { key: "4", text: "Paypal" },
      { key: "5", text: "Variations" }, { key: "6", text: "Orders" }, { key: "7", text: "Description" }, { key: "8", text: "Coupon" },
      { key: "9", text: "Performance" }, { key: "10", text: "uv" }, { key: "11", text: "Today's Deals" }, { key: "12", text: "FBA" },
      { key: "13", text: "Lightning Deals" }, { key: "14", text: "positive feedback" }, { key: "15", text: "P4P" }, { key: "16", text: "Best Sellers" }
    ],
    right: [
      { key: "A", text: "直通车" }, { key: "B", text: "今日特惠" }, { key: "C", text: "包邮或免邮" }, { key: "D", text: "变体" },
      { key: "E", text: "独立访客" }, { key: "F", text: "秒杀" }, { key: "G", text: "产品上传" }, { key: "H", text: "速卖通" },
      { key: "I", text: "优惠券" }, { key: "J", text: "亚马逊一条龙物流" }, { key: "K", text: "描述" }, { key: "L", text: "贝宝" },
      { key: "M", text: "订单" }, { key: "N", text: "绩效" }, { key: "O", text: "热卖品" }, { key: "P", text: "好评" }
    ],
    answer: { "1": "G", "2": "H", "3": "C", "4": "L", "5": "D", "6": "M", "7": "K", "8": "I", "9": "N", "10": "E", "11": "B", "12": "J", "13": "F", "14": "P", "15": "A", "16": "O" },
    analysis: "参考配对：1 listing→G 产品上传；2 Aliexpress→H 速卖通；3 Free shipping→C 包邮或免邮；4 Paypal→L 贝宝；5 Variations→D 变体；6 Orders→M 订单；7 Description→K 描述；8 Coupon→I 优惠券；9 Performance→N 绩效；10 uv→E 独立访客；11 Today's Deals→B 今日特惠；12 FBA→J 亚马逊一条龙物流（Fulfillment by Amazon）；13 Lightning Deals→F 秒杀；14 positive feedback→P 好评；15 P4P→A 直通车（Pay for Performance）；16 Best Sellers→O 热卖品。"
  },
  {
    id: 46, type: "match", score: 5, topic: "标题分析",
    flag: "typo", flagNote: "原卷第 5 项中的 “Sliver” 应为 “Silver”（银色）。另外“2024”放在实际亚马逊标题中需注意是否符合最新 75 字符精简规范。",
    stem: "亚马逊商品标题分析连连看（判断每个片段属于哪类词）",
    left: [
      { key: "1", text: "2024" },
      { key: "2", text: "Apple" },
      { key: "3", text: "Air Laptop; Macbook" },
      { key: "4", text: "8GB RAM;256GB SSD Storage;13\" Retina Display......" },
      { key: "5", text: "Works with iphone/ipad Sliver" }
    ],
    right: [
      { key: "A", text: "属性词" }, { key: "B", text: "核心词" }, { key: "C", text: "长尾词" }, { key: "D", text: "营销词" }, { key: "E", text: "品牌词" }
    ],
    answer: { "1": "D", "2": "E", "3": "B", "4": "A", "5": "C" },
    analysis: "参考配对：1 2024→D 营销词（年份/时效性卖点，用于吸引点击）；2 Apple→E 品牌词；3 Air Laptop; Macbook→B 核心词（产品名称）；4 8GB RAM、256GB SSD、13寸视网膜屏→A 属性词（规格、配置）；5 Works with iphone/ipad→C 长尾词（兼容性、场景化的具体搜索短语）。"
  },
  {
    id: 47, type: "match", score: 8, topic: "客服回复",
    flag: "typo", flagNote: "原卷截图英文多处拼写有误（已适度规整便于阅读）；其中 A 项的 “WordFirst” 实际为 “WorldFirst”（万里汇）。",
    stem: "跨境客服回复连连看（将第1组客服场景与第2组英文回复配对）",
    left: [
      { key: "1", text: "回应支付" }, { key: "2", text: "订单确认" }, { key: "3", text: "回应砍价" }, { key: "4", text: "退货说明" }, { key: "5", text: "请求好评" },
      { key: "6", text: "发货提醒" }, { key: "7", text: "回应物流" }, { key: "8", text: "感谢好评" }, { key: "9", text: "清关提醒" }, { key: "10", text: "订单催付" }
    ],
    right: [
      { key: "A", text: "Thanks for your interests in our products. Alipay, Paypal, Payoneer, WordFirst are accepted on AliExpress. These payment methods are monitored by the platform and you can trust them. Best regards." },
      { key: "B", text: "Thanks for your positive feedback. It's a great encouragement which keeps us improving... Best regards." },
      { key: "C", text: "We are glad about your order of xxx, but it seems that the order is still unpaid. If there is any offer or you need more details of this item, please feel free to contact us... Best regards." },
      { key: "D", text: "Thanks for your interests in our products. I'm sorry to tell you that we can't offer that low price you asked for as the price leaves us limited profit already. However, we'd like to send you some samples or offer you 10% off discount over 10 pieces. Best regards." },
      { key: "E", text: "Thanks for your order. Due to customs clearance, please confirm that you have received the notice... Thanks for your support. Best regards." },
      { key: "F", text: "Thanks for shopping in our store on August 14 by EMS. The tracking number is XXXXX. We have shipped out your order; you will get the updated tracking information later... Best regards." },
      { key: "G", text: "Thanks for your order. Please confirm the following information: Receipt address, Product name/number, Color, Quantity." },
      { key: "H", text: "Thanks for your interests in our products. If you are unsatisfied with our product, you can return it to us... Best regards." },
      { key: "I", text: "Thanks for your interests in our products. We send the item with free shipping by China ePacket. It will take about 15 days to your destination... Best regards." },
      { key: "J", text: "Thanks for your support. We are very happy that you have received the order. If you are satisfied with this item, please leave a positive feedback. It will be a great encouragement for us to improve our service and quality... Best regards." }
    ],
    answer: { "1": "A", "2": "G", "3": "D", "4": "H", "5": "J", "6": "F", "7": "I", "8": "B", "9": "E", "10": "C" },
    analysis: "参考配对：1 回应支付→A（介绍支持的支付方式）；2 订单确认→G（确认收货地址、品名、颜色、数量）；3 回应砍价→D（说明利润有限，转而提供样品或满10件9折）；4 退货说明→H（不满意可退货）；5 请求好评→J（确认收货后请买家留好评）；6 发货提醒→F（已通过EMS发货并告知运单号）；7 回应物流→I（中国ePacket免邮，约15天送达）；8 感谢好评→B（感谢买家的好评与鼓励）；9 清关提醒→E（提醒注意清关）；10 订单催付→C（订单仍未支付，提醒付款）。"
  }
]);
