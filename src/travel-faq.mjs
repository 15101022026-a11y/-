// Shared reference links keep all three translations aligned. Entry guidance checked on 2026-12-16.
const references = {
  sg: ['Singapore MFA', '新加坡外交部', '新加坡外交部', 'https://www.mfa.gov.sg/travelling-overseas/travel-advisories-notices-and-visa-information/china/'],
  my: ['Malaysia visa rules', '马来西亚护照规定', '馬來西亞護照規定', 'https://my.china-embassy.gov.cn/eng/fwzc/lsyw/qz/202508/t20250801_11681401.htm'],
  th: ['Thailand visa rules', '泰国护照规定', '泰國護照規定', 'https://th.china-embassy.gov.cn/eng/zgqz/va/202305/t20230521_11080898.htm'],
  missions: ['Find a Chinese embassy', '查找中国驻外使领馆', '查詢中國駐外使領館', 'https://www.mfa.gov.cn/eng/zwjg/'],
  money: ['Payment guide for visitors', '境外游客支付指南', '境外遊客支付指南', 'https://english.www.gov.cn/2025special/bizexpatsinchina2025/'],
  jiangnan: ['5 days in Jiangnan', '江南 5 天', '江南 5 天', '#shanghai-suzhou-hangzhou-5-days'],
  sichuan: ['Chengdu and Chongqing', '成都与重庆', '成都與重慶', '#chengdu-chongqing-6-days'],
  guangdong: ['Guangzhou and Shenzhen', '广州与深圳', '廣州與深圳', '#guangzhou-shenzhen-4-days'],
};

const topics = [
  {
    "id": "destinations",
    "en": [
      "Where can I start my trip in China?",
      "Choose your arrival city and fly home from another if that suits you. For a short break, try Guangzhou and Shenzhen in four days. With six days, pair Chengdu with Chongqing."
    ],
    "zh": [
      "中国之旅可以从哪座城市开始？",
      "出发地可以自选，返程也可以换一座城市。短假可以用 4 天游广州和深圳，有 6 天可以从成都出发，玩到重庆再返程。"
    ],
    "hant": [
      "中國之旅可以從哪座城市開始？",
      "出發地可以自選，返程也可以換一座城市。短假可以用 4 天遊廣州和深圳，有 6 天可以從成都出發，玩到重慶再返程。"
    ],
    "links": [
      "guangdong",
      "sichuan"
    ]
  },
  {
    "id": "visa",
    "en": [
      "Do I need a visa for mainland China?",
      "For tourism, Singaporean, Malaysian and Thai ordinary passport holders can visit visa-free for up to 30 days per trip. Malaysian and Thai visitors have a 90-day limit in any 180 days. Malaysian passports need at least six months’ validity. Check the latest rules for your passport before flying."
    ],
    "zh": [
      "去中国内地旅游需要签证吗？",
      "持新加坡、马来西亚或泰国普通护照，单次旅游可免签停留最多 30 天。马来西亚和泰国旅客每 180 天内累计不超过 90 天，马来西亚护照剩余有效期须至少 6 个月。出发前请按所持护照核对最新规定。"
    ],
    "hant": [
      "去中國內地旅遊需要簽證嗎？",
      "持新加坡、馬來西亞或泰國普通護照，單次旅遊可免簽停留最多 30 天。馬來西亞和泰國旅客每 180 天內累計不超過 90 天，馬來西亞護照剩餘有效期須至少 6 個月。出發前請依所持護照核對最新規定。"
    ],
    "links": [
      "sg",
      "my",
      "th",
      "missions"
    ]
  },
  {
    "id": "payments",
    "en": [
      "How can I pay in China?",
      "Link a supported international card to Alipay or WeChat Pay before your trip. At participating shops you can also try Touch ’n Go eWallet, TrueMoney or GCash. Carry some yuan as a backup."
    ],
    "zh": [
      "在中国可以用哪些方式付款？",
      "可提前将支持的国际银行卡绑定到支付宝或微信支付。部分商户也支持 Touch ’n Go eWallet、TrueMoney 或 GCash。建议随身备少量人民币现金。"
    ],
    "hant": [
      "在中國可以用哪些方式付款？",
      "可在出發前將支援的國際銀行卡綁定至支付寶或微信支付。部分店家也接受 Touch ’n Go eWallet、TrueMoney 或 GCash。建議隨身備少量人民幣現金。"
    ],
    "links": [
      "money"
    ]
  },
  {
    "id": "halal",
    "en": [
      "How do I find halal food and plan prayer breaks?",
      "Look for 清真 (qīngzhēn) on restaurant signs. Check halal certification and hotel breakfasts in advance. On day trips, agree on a time and place for prayers before setting out."
    ],
    "zh": [
      "怎样找清真餐厅、安排礼拜？",
      "找餐厅时可留意“清真”标识，提前核实清真认证和酒店早餐。出发去郊外或跨城旅行前，先和导游约好礼拜时间和地点。"
    ],
    "hant": [
      "如何找清真餐廳、安排禮拜時間？",
      "找餐廳時可留意「清真」標誌，提前確認清真認證和酒店早餐。出發去郊外或跨城旅行前，先和導遊約好禮拜時間和地點。"
    ]
  },
  {
    "id": "family",
    "en": [
      "How can we keep the pace easy for children or older parents?",
      "Plan one main outing a day and allow time to rest. Staying in Shanghai for day trips to Suzhou and Hangzhou also saves the family from packing up between stops."
    ],
    "zh": [
      "带长辈和孩子，怎么安排更轻松？",
      "每天安排一个主要景点，留出午休时间。比如游江南可以连住上海，分两天往返苏州和杭州，少换酒店、少搬行李。"
    ],
    "hant": [
      "帶長輩和孩子，怎麼安排更輕鬆？",
      "每天安排一個主要景點，留出午休時間。比如遊江南可以連住上海，分兩天往返蘇州和杭州，少換酒店、少搬行李。"
    ],
    "links": [
      "jiangnan"
    ]
  },
  {
    "id": "quote",
    "en": [
      "What does the tour price include?",
      "Inclusions vary by trip. Check whether the quote is per person or per group and confirm the currency. Ask about guide language, airport transfers, hotels, meals, train tickets and admission fees."
    ],
    "zh": [
      "团费包含哪些项目？",
      "各条线路以书面报价为准。先核对币种、导游语种和计价方式，再确认接送机、酒店、餐食、车票和景点门票是否包含。"
    ],
    "hant": [
      "團費包含哪些項目？",
      "各條路線以書面報價為準。先核對幣別、導遊語言和計價方式，再確認接送機、酒店、餐食、車票和景點門票是否包含。"
    ]
  }
];

export function travelFaq(locale) {
  return topics.map(({ id, links = [], [locale]: [question, ...paragraphs] }) => ({
    id,
    question,
    paragraphs,
    links: links.map(key => {
      const [en, zh, hant, href] = references[key];
      return { label: { en, zh, hant }[locale], href };
    })
  }));
}
