/* 连线题（二）：第 48、49、50 题 */
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    id: 48, type: "match", score: 4, topic: "限时限量折扣",
    flag: "outdated", flagNote: "题图截自 2019 年旧版速卖通卖家后台界面，新版导航与视觉已调整，但活动创建逻辑（选入口→填基本信息→加商品→设折扣库存）一致。",
    stem: "速卖通限时限量折扣操作连连看（将第1组操作步骤与第2组截图配对，截图见题图）",
    image: "assets/q48_right.png",
    imageCaption: "题图（原截图右半部分）：第2组 A、B、C、D 四张操作截图",
    left: [
      { key: "1", text: "添加参与活动商品" },
      { key: "2", text: "设置折扣商品的促销信息" },
      { key: "3", text: "填写活动基本信息。点击“创建活动”后可以新建店铺限时限量折扣活动，输入完毕活动基本信息后，点“提交”即可" },
      { key: "4", text: "创建活动：登录“我的速卖通”，点击“营销活动-店铺活动-店铺限时限量”" }
    ],
    right: [
      { key: "A", text: "速卖通后台“营销活动-店铺活动”页面，红框指向“限时限量折扣”入口" },
      { key: "B", text: "已选商品列表：设置折扣、限购、活动库存后点击“确定”" },
      { key: "C", text: "“店铺活动类型：限时限量折扣”表单：填写活动名称、开始/结束时间后点击“确定”" },
      { key: "D", text: "“活动商品及促销规则设置”页：右上角红框“还可选60个产品，点击添加产品”" }
    ],
    answer: { "1": "D", "2": "B", "3": "C", "4": "A" },
    analysis: "参考配对：1 添加参与活动商品→D（活动商品设置页点击“添加产品”）；2 设置折扣商品的促销信息→B（在商品列表中填写折扣、限购数量、活动库存并确定）；3 填写活动基本信息→C（填写活动名称、活动开始与结束时间并确定）；4 创建活动入口→A（营销活动-店铺活动-限时限量折扣）。"
  },
  {
    id: 49, type: "match", score: 5, topic: "选品",
    stem: "亚马逊“Best Sellers”选品参考连连看（将第1组操作步骤与第2组截图配对，截图见题图）",
    images: ["assets/q49_right1.png", "assets/q49_right2.png"],
    imageCaption: "题图（原截图右半部分）：第2组 A、B、C（第一张）与 D、E（第二张）",
    left: [
      { key: "1", text: "登录网站www.amazon.com，切换站点至美国，图示90041为洛杉矶邮编" },
      { key: "2", text: "在搜索页面找到Featured按钮，点击按照“Best Sellers”排列产品" },
      { key: "3", text: "按照“Best Sellers”排序，锁定top3进行选品参考" },
      { key: "4", text: "以关键词“sports water bottle”进行搜索，系统显示搜索结果10000条以上，数量多，说明该类目热度高" },
      { key: "5", text: "同时，系统显示“Brands”为 40 个，品牌较为分散，说明该行业集中度不太高，即垄断程度不太高，新手卖家还有进入空间。" }
    ],
    right: [
      { key: "A", text: "搜索页右上角排序下拉框：Featured / Price: Low to High / ... / Best Sellers（红框圈出 Best Sellers）" },
      { key: "B", text: "搜索结果页显示“1-48 of over 10,000 results for 'sports water bottle'”，站点为 Los Angeles 90041" },
      { key: "C", text: "按 Best Sellers 排序后的搜索结果页：前 3 名商品列表（多款运动水壶）" },
      { key: "D", text: "Brands 品牌筛选列表：Under Armour、adidas、Gatorade、CamelBak、Nike 等大量品牌" },
      { key: "E", text: "配送地址弹窗 Choose your location：输入邮编 90041 并点击 Apply、Done" }
    ],
    answer: { "1": "E", "2": "A", "3": "C", "4": "B", "5": "D" },
    analysis: "参考配对：1 切换站点至美国并设置洛杉矶邮编90041→E（配送地址弹窗）；2 在搜索页排序下拉框中点击 Best Sellers→A；3 按 Best Sellers 排序后锁定 top3→C；4 搜索 sports water bottle 显示10000+条结果→B；5 Brands 筛选栏显示大量品牌→D。"
  },
  {
    id: 50, type: "match", score: 4, topic: "平台认知",
    stem: "跨境平台连连看（看题图中的平台 LOGO，选择对应的平台名称）",
    image: "assets/q50_logos.png",
    imageCaption: "题图（原截图裁剪）：第1组 8 个跨境平台 LOGO",
    left: [
      { key: "1", text: "第1个LOGO（红色 AliExpress 标志）" },
      { key: "2", text: "第2个LOGO（Alibaba.com Global trade starts here）" },
      { key: "3", text: "第3个LOGO（DHgate.com 敦煌网）" },
      { key: "4", text: "第4个LOGO（global sources）" },
      { key: "5", text: "第5个LOGO（蓝色 W 图形）" },
      { key: "6", text: "第6个LOGO（Made-in-China.com）" },
      { key: "7", text: "第7个LOGO（eBay）" },
      { key: "8", text: "第8个LOGO（amazon）" }
    ],
    right: [
      { key: "A", text: "亿贝" }, { key: "B", text: "Wish" }, { key: "C", text: "中国制造网" }, { key: "D", text: "亚马逊" },
      { key: "E", text: "速卖通" }, { key: "F", text: "环球资源" }, { key: "G", text: "敦煌网" }, { key: "H", text: "阿里巴巴国际站" }
    ],
    answer: { "1": "E", "2": "H", "3": "G", "4": "F", "5": "B", "6": "C", "7": "A", "8": "D" },
    analysis: "参考配对：1 AliExpress→E 速卖通；2 Alibaba.com→H 阿里巴巴国际站；3 DHgate.com→G 敦煌网；4 global sources→F 环球资源；5 蓝色 W 标志→B Wish；6 Made-in-China.com→C 中国制造网；7 eBay→A 亿贝；8 amazon→D 亚马逊。"
  }
]);
