import { jiangnan, sichuan, guangdong } from './regions.mjs';

export const copy = {
  en: {
    language: 'en',
    title: 'Private China Tours & Multi-City Itineraries | China Routes',
    description: 'Explore China city by city. Compare private itineraries across China, from Shanghai and Hangzhou to Chengdu, Chongqing and Beijing.',
    brand: 'China Routes',
    homeLabel: 'China Routes home',
    navigation: 'Main navigation',
    skipLink: 'Skip to content',
    trips: 'Find a trip',
    faq: 'Travel FAQs',
    faqTitle: 'China travel FAQs', faqRegion: 'From Southeast Asia',
    switchLanguage: '简体中文',
    alternateLanguage: 'zh-Hans',
    enquire: 'Get a quote',
    routesTitle: 'Tours across China',
    routesDescription: 'Choose a starting city and adjust the stops to suit your dates and pace.',
    routeFilters: 'Filter itineraries',
    sample: 'Sample itineraries',
    details: 'Day-by-day itinerary',
    day: (number) => `Day ${number}`,
    duration: (number) => `${number} days`,
    results: (number) => `${number} ${number === 1 ? 'itinerary' : 'itineraries'} shown`,
    quoteTitle: 'Plan your China trip',
    quoteDescription: 'Share your group size, travel month and the cities you want to see. Use the enquiry preview to check the details of your trip.',
    quoteFooter: 'Flying from Malaysia or Singapore? Include your departure city if you already know it.',
    route: 'Preferred itinerary',
    undecided: 'Help me choose',
    month: 'Travel month',
    monthPlaceholder: 'Not decided yet',
    months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    travellers: 'Travellers',
    email: 'Email address',
    departure: 'Departure city',
    departurePlaceholder: 'e.g. Kuala Lumpur',
    notes: 'Anything else we should know?',
    notesPlaceholder: 'Preferred pace, interests or special arrangements',
    optional: 'Optional',
    formButton: 'Preview my enquiry',
    formNote: 'This preview prepares an enquiry summary you can review and copy.',
    resultTitle: 'Your enquiry summary',
    resultRoute: 'Itinerary',
    copyButton: 'Copy summary',
    copied: 'Copied.',
    selectSummary: 'Summary selected. Use your device’s Copy command.',
    scriptsNote: 'Enable JavaScript to preview your enquiry.',
    footerNote: 'Private journeys across China'
  },
  zh: {
    language: 'zh-Hans',
    title: '中国私家游与多城连线｜领航中国游',
    description: '探索全国各地的私家游和多城连线，查看京西沪、江南、川渝、广深等参考行程，按城市和天数选择玩法。',
    brand: '领航中国游',
    homeLabel: '领航中国游首页',
    navigation: '主导航',
    skipLink: '跳到正文',
    trips: '查看线路',
    faq: '常见问题',
    faqTitle: '中国旅行常见问题', faqRegion: '从东南亚出发',
    switchLanguage: 'English',
    alternateLanguage: 'en',
    enquire: '获取报价',
    routesTitle: '热门线路',
    routesDescription: '出发城市、停留天数和游览顺序可按需要调整。',
    routeFilters: '筛选线路',
    sample: '示例行程',
    details: '查看逐日行程',
    day: (number) => `第 ${number} 天`,
    duration: (number) => `${number} 天`,
    results: (number) => `显示 ${number} 条线路`,
    quoteTitle: '规划你的中国之旅',
    quoteDescription: '选好想去的城市，填写同行人数和计划出行的月份，在站内预览整份询价需求。',
    quoteFooter: '从马来西亚或新加坡出发？如果已确定出发城市，可以一起填写。',
    route: '意向线路',
    undecided: '还没决定，请帮我推荐',
    month: '出行月份',
    monthPlaceholder: '暂未确定',
    months: Array.from({ length: 12 }, (_, i) => `${i + 1}月`),
    travellers: '同行人数',
    email: '电子邮箱',
    departure: '出发城市',
    departurePlaceholder: '例如吉隆坡',
    notes: '其他需求',
    notesPlaceholder: '如偏好的节奏、必去景点或特别安排',
    optional: '选填',
    formButton: '预览询价',
    formNote: '预览会整理一份可核对、可复制的询价摘要。',
    resultTitle: '询价摘要',
    resultRoute: '线路',
    copyButton: '复制摘要',
    copied: '已复制。',
    selectSummary: '已选中摘要，可使用设备的复制功能。',
    scriptsNote: '开启 JavaScript 后可以预览询价。',
    footerNote: '中国私家游与多城连线'
  }
};

const classicRoutes = [
  {
    id: 'beijing-4-days',
    group: 'single',
    image: 'forbidden-city.jpg',
    days: 4,
    en: {
      alt: 'A corner tower of the Forbidden City reflected in its moat',
      title: 'Beijing essentials', headline: 'Beijing at your pace',
      cities: 'Beijing',
      summary: 'The Forbidden City, the Great Wall and time to explore the capital at a comfortable pace.',
      itinerary: [
        ['Arrive in Beijing', 'Settle in and leave time for a short neighbourhood walk if you arrive early.'],
        ['Imperial Beijing', 'Plan a visit to the Forbidden City, followed by views from Jingshan or a hutong walk.'],
        ['Great Wall', 'Spend the day at Mutianyu. Allow extra time for rest stops or the cable car if preferred.'],
        ['Leave Beijing', 'Visit the Temple of Heaven if your departure time allows.']
      ]
    },
    zh: {
      alt: '故宫角楼倒映在护城河中',
      title: '北京经典私家游', headline: '慢游京城',
      cities: '北京',
      summary: '用四天看故宫和长城，保留在北京市区散步和休息的时间。',
      itinerary: [
        ['抵达北京', '入住后休息。若抵达较早，可到住宿周边走走。'],
        ['故宫与老北京', '安排故宫游览，并根据体力选择登景山或逛胡同。'],
        ['慕田峪长城', '留出一天游览长城，可按步行偏好增加休息时间或选择缆车。'],
        ['离开北京', '若返程时间充裕，可安排天坛。']
      ]
    }
  },
  {
    id: 'beijing-xian-7-days',
    group: 'multi',
    image: 'terracotta.jpg',
    days: 7,
    en: {
      alt: 'Ranks of Terracotta Warriors near Xi’an',
      title: 'Beijing & Xi’an', headline: 'Two ancient capitals',
      cities: 'Beijing · Xi’an',
      summary: 'Pair Beijing’s palaces and the Great Wall with the Terracotta Army and Xi’an’s old city.',
      itinerary: [
        ['Arrive in Beijing', 'Keep the first day light, with time to settle in.'],
        ['Forbidden City & hutongs', 'Visit the palace complex and explore one of Beijing’s old neighbourhoods.'],
        ['Great Wall', 'Spend the day at Mutianyu and return to Beijing.'],
        ['Beijing to Xi’an', 'Travel by high-speed train and settle in for the evening.'],
        ['Terracotta Army', 'Visit the excavation halls near Xi’an and allow time for the museum exhibits.'],
        ['Xi’an old city', 'Explore the City Wall and the streets around the Muslim Quarter at your preferred pace.'],
        ['Leave Xi’an', 'Allow time for your outbound train or flight.']
      ]
    },
    zh: {
      alt: '西安秦始皇陵兵马俑',
      title: '北京＋西安', headline: '两座古都',
      cities: '北京 · 西安',
      summary: '从北京的故宫、长城，到西安的兵马俑和古城。',
      itinerary: [
        ['抵达北京', '第一天以入住和休息为主。'],
        ['故宫与胡同', '参观故宫，选择一处老街区慢慢走。'],
        ['慕田峪长城', '全天游览慕田峪，之后返回北京市区。'],
        ['北京至西安', '乘高铁前往西安，抵达后入住休息。'],
        ['兵马俑', '游览兵马俑展厅，为博物馆展览留出时间。'],
        ['西安古城', '根据步行偏好游览城墙和回民街周边。'],
        ['离开西安', '为返程车次或航班留足时间。']
      ]
    }
  },
  {
    id: 'beijing-xian-shanghai-9-days',
    group: 'multi',
    image: 'shanghai.jpg',
    days: 9,
    en: {
      alt: 'Shanghai’s Pudong skyline lit up at night across the Huangpu River',
      title: 'Beijing, Xi’an & Shanghai', headline: 'From Beijing to the Bund',
      cities: 'Beijing · Xi’an · Shanghai',
      summary: 'Combine imperial sights, the Terracotta Army and the Shanghai waterfront in one trip.',
      itinerary: [
        ['Arrive in Beijing', 'Settle in after your flight and keep the evening flexible.'],
        ['Beijing’s old city', 'Plan the Forbidden City and Jingshan, with time for a hutong stroll.'],
        ['Great Wall', 'Visit Mutianyu, returning to Beijing in the afternoon.'],
        ['Beijing to Xi’an', 'Take the train to Xi’an and leave the rest of the day free.'],
        ['Terracotta Army', 'Visit the Terracotta Army and explore inside Xi’an’s old city if time allows.'],
        ['Xi’an to Shanghai', 'Travel to Shanghai by train or flight, depending on your preferred schedule.'],
        ['Shanghai’s waterfront', 'Explore the Bund and the old city around Yuyuan Garden.'],
        ['Shanghai at your pace', 'Choose a museum, a neighbourhood walk or free time for shopping and cafés.'],
        ['Leave Shanghai', 'Plan your final transfer around your departure airport and flight time.']
      ]
    },
    zh: {
      alt: '黄浦江畔的上海浦东夜景',
      title: '北京＋西安＋上海', headline: '从北京到外滩',
      cities: '北京 · 西安 · 上海',
      summary: '一趟连游故宫、长城、兵马俑和上海外滩。',
      itinerary: [
        ['抵达北京', '入住后自由休息，晚间安排视抵达时间而定。'],
        ['北京老城', '计划游览故宫与景山，留些时间逛胡同。'],
        ['慕田峪长城', '游览慕田峪，下午返回北京市区。'],
        ['北京至西安', '乘高铁前往西安，抵达后自由安排。'],
        ['兵马俑', '参观兵马俑，时间充裕时再游览西安城内。'],
        ['西安至上海', '根据出行时段选择火车或航班。'],
        ['外滩与豫园', '逛外滩，并安排豫园周边的老城游览。'],
        ['上海自由安排', '选择博物馆、街区散步，或留出购物与喝咖啡的时间。'],
        ['离开上海', '按返程机场和航班时间安排送行。']
      ]
    }
  }
];

export const routes = [classicRoutes[0], jiangnan, sichuan, guangdong, classicRoutes[1], classicRoutes[2]];

export const discover = {
  "en": {
    "title": "Explore China",
    "detail": "Choose a city or combine several stops on a private trip",
    "q": "Places, tours or activities",
    "submit": "Search",
    "suggest": "Suggestions",
    "clear": "Show all tours",
    "no": "No tours found",
    "tip": "Try a shorter search or tell us where you’d like to go.",
    "custom": "Plan my trip",
    "menu": "Menu",
    "all": "All tours",
    "local": "Single city",
    "multi": "Multi-city",
    "nav": "Explore tours",
    "faq": "Travel FAQs"
  },
  "zh": {
    "title": "发现中国",
    "detail": "选一座城慢游，或把几座城市连成一次旅行",
    "q": "搜索城市、景点或玩法",
    "submit": "搜索",
    "suggest": "搜索建议",
    "clear": "查看全部线路",
    "no": "暂无匹配的线路",
    "tip": "试试更短的关键词，或告诉我们你想去的地方。",
    "custom": "定制行程",
    "menu": "菜单",
    "all": "全部",
    "local": "一地深游",
    "multi": "多城连线",
    "nav": "精选线路",
    "faq": "常见问题"
  }
};
