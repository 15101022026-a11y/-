// Shared reference links keep both translations aligned. Entry guidance checked on 2026-12-16.
const references = {
  sg: ['Singapore MFA', '新加坡外交部', 'https://www.mfa.gov.sg/travelling-overseas/travel-advisories-notices-and-visa-information/china/'],
  my: ['Malaysia visa rules', '马来西亚护照规定', 'https://my.china-embassy.gov.cn/eng/fwzc/lsyw/qz/202508/t20250801_11681401.htm'],
  th: ['Thailand visa rules', '泰国护照规定', 'https://th.china-embassy.gov.cn/eng/zgqz/va/202305/t20230521_11080898.htm'],
  missions: ['Find a Chinese embassy', '查找中国驻外使领馆', 'https://www.mfa.gov.cn/eng/zwjg/'],
  money: ['Payment guide for visitors', '境外游客支付指南', 'https://english.www.gov.cn/2025special/bizexpatsinchina2025/'],
  jiangnan: ['5 days in Jiangnan', '江南 5 天', '#shanghai-suzhou-hangzhou-5-days'],
  sichuan: ['Chengdu and Chongqing', '成都与重庆', '#chengdu-chongqing-6-days'],
  guangdong: ['Guangzhou and Shenzhen', '广州与深圳', '#guangzhou-shenzhen-4-days'],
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
    ]
  }
];

export function travelFaq(locale) {
  return topics.map(({ id, links = [], [locale]: [question, ...paragraphs] }) => ({
    id,
    question,
    paragraphs,
    links: links.map(key => {
      const [en, zh, href] = references[key];
      return { label: locale === 'zh' ? zh : en, href };
    })
  }));
}
