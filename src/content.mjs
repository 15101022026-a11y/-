import { jiangnan, sichuan, guangdong } from './regions.mjs';

export const copy = {
  en: {
    language: 'en',
    title: 'Private China Tours & Multi-City Itineraries | CHINA TALE',
    description: 'Explore China city by city. Compare private itineraries across China, from Shanghai and Hangzhou to Chengdu, Chongqing and Beijing.',
    brand: 'CHINA TALE',
    homeLabel: 'CHINA TALE home',
    navigation: 'Main navigation',
    skipLink: 'Skip to content',
    trips: 'Find a trip',
    faq: 'Travel FAQs',
    faqTitle: 'China travel FAQs', faqRegion: 'From Southeast Asia',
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
    title: '中国私家游与多城连线｜CHINA TALE',
    description: '探索全国各地的私家游和多城连线，查看京西沪、江南、川渝、广深等参考行程，按城市和天数选择玩法。',
    brand: 'CHINA TALE',
    homeLabel: 'CHINA TALE 首页',
    navigation: '主导航',
    skipLink: '跳到正文',
    trips: '查看线路',
    faq: '常见问题',
    faqTitle: '中国旅行常见问题', faqRegion: '从东南亚出发',
    enquire: '获取报价',
    routesTitle: '热门线路',
    routesDescription: '出发城市、停留天数和游览顺序可按需要调整。',
    routeFilters: '筛选线路',
    sample: '参考行程',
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
  },
  hant: {
    language: 'zh-Hant',
    title: '中國私家遊與多城之旅｜CHINA TALE',
    description: '探索全國各地的私家遊和多城之旅，查看北京、西安、上海、江南、川渝、廣州、深圳等參考行程，按城市和天數選擇玩法。',
    brand: 'CHINA TALE',
    homeLabel: 'CHINA TALE 首頁',
    navigation: '主選單',
    skipLink: '跳至主要內容',
    trips: '查看路線',
    faq: '常見問題',
    faqTitle: '中國旅行常見問題', faqRegion: '從東南亞出發',
    enquire: '索取報價',
    routesTitle: '熱門路線',
    routesDescription: '出發城市、停留天數和遊覽順序都可依需求調整。',
    routeFilters: '篩選路線',
    sample: '參考行程',
    details: '查看逐日行程',
    day: (number) => `第 ${number} 天`,
    duration: (number) => `${number} 天`,
    results: (number) => `顯示 ${number} 條路線`,
    quoteTitle: '規劃你的中國之旅',
    quoteDescription: '選好想去的城市，填寫同行人數和預計出發的月份，即可預覽詢價內容。',
    quoteFooter: '從馬來西亞或新加坡出發？如果已確定出發城市，可以一起填寫。',
    route: '偏好的路線',
    undecided: '還沒決定，請幫我推薦',
    month: '出發月份',
    monthPlaceholder: '暫未確定',
    months: Array.from({ length: 12 }, (_, i) => `${i + 1}月`),
    travellers: '同行人數',
    email: '電子郵件地址',
    departure: '出發城市',
    departurePlaceholder: '例如吉隆坡',
    notes: '其他需求',
    notesPlaceholder: '如偏好的節奏、必去景點或特別安排',
    optional: '選填',
    formButton: '預覽詢價',
    formNote: '預覽會整理一份可核對、可複製的詢價摘要。',
    resultTitle: '詢價摘要',
    resultRoute: '路線',
    copyButton: '複製摘要',
    copied: '已複製。',
    selectSummary: '已選取摘要，請使用裝置的複製功能。',
    scriptsNote: '開啟 JavaScript 後可以預覽詢價。',
    footerNote: '中國私家遊與多城之旅'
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
    },
    hant: {
      alt: '故宮角樓倒映在護城河中',
      title: '北京經典私家遊', headline: '慢遊京城',
      cities: '北京',
      summary: '用四天看故宮和長城，保留在北京市區散步和休息的時間。',
      itinerary: [
        ['抵達北京', '入住後休息。若抵達較早，可到住宿周邊走走。'],
        ['故宮與老北京', '安排故宮遊覽，並根據體力選擇登景山或逛胡同。'],
        ['慕田峪長城', '留出一天遊覽長城，可按步行偏好增加休息時間或選擇纜車。'],
        ['離開北京', '若返程時間充裕，可安排天壇。']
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
    },
    hant: {
      alt: '西安秦始皇陵兵馬俑',
      title: '北京＋西安', headline: '兩座古都',
      cities: '北京 · 西安',
      summary: '從北京的故宮、長城，到西安的兵馬俑和古城。',
      itinerary: [
        ['抵達北京', '第一天以入住和休息為主。'],
        ['故宮與胡同', '參觀故宮，選擇一處老街區慢慢走。'],
        ['慕田峪長城', '全天遊覽慕田峪，之後返回北京市區。'],
        ['北京至西安', '乘高鐵前往西安，抵達後入住休息。'],
        ['兵馬俑', '遊覽兵馬俑展廳，為博物館展覽留出時間。'],
        ['西安古城', '根據步行偏好遊覽城牆和回民街周邊。'],
        ['離開西安', '為返程車次或航班留足時間。']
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
    },
    hant: {
      alt: '黃浦江畔的上海浦東夜景',
      title: '北京＋西安＋上海', headline: '從北京到外灘',
      cities: '北京 · 西安 · 上海',
      summary: '一趟連遊故宮、長城、兵馬俑和上海外灘。',
      itinerary: [
        ['抵達北京', '入住後稍作休息，晚間安排視抵達時間而定。'],
        ['北京老城', '預計遊覽故宮與景山，留些時間逛胡同。'],
        ['慕田峪長城', '遊覽慕田峪，下午返回北京市區。'],
        ['北京至西安', '乘高鐵前往西安，抵達後自由安排。'],
        ['兵馬俑', '參觀兵馬俑，時間充裕時再遊覽西安城內。'],
        ['西安至上海', '根據出行時段選擇火車或航班。'],
        ['外灘與豫園', '逛外灘，並安排豫園周邊的老城遊覽。'],
        ['上海自由安排', '可以逛博物館、漫步街區，或留些時間購物、喝咖啡。'],
        ['離開上海', '按返程機場和航班時間安排送行。']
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
  },
  "hant": {
    "title": "發現中國",
    "detail": "選一座城慢遊，或把幾座城市連成一次旅行",
    "q": "搜尋城市、景點或玩法",
    "submit": "搜尋",
    "suggest": "搜尋建議",
    "clear": "查看全部路線",
    "no": "找不到符合條件的路線",
    "tip": "試試更短的關鍵字，或告訴我們你想去的地方。",
    "custom": "客製行程",
    "menu": "選單",
    "all": "全部",
    "local": "單城深度遊",
    "multi": "多城之旅",
    "nav": "精選路線",
    "faq": "常見問題"
  }
};
