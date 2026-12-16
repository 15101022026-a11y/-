// These are sample journeys, with no fixed departures or guaranteed inclusions.
export const jiangnan = {
  id: 'shanghai-suzhou-hangzhou-5-days',
  group: 'multi',
  days: 5,
  image: 'west-lake.jpg',
  en: {
    title: 'Shanghai, Suzhou & Hangzhou',
    headline: 'Gardens and West Lake',
    cities: 'Shanghai · Suzhou · Hangzhou',
    alt: 'A pavilion silhouetted at sunset on West Lake, Hangzhou',
    summary: 'Stay in Shanghai and take two day trips by train, one to Suzhou’s gardens and one to West Lake.',
    itinerary: [
      ['Arrive in Shanghai', 'Settle in for four nights in the same hotel.'],
      ['Shanghai old and new', 'Browse the streets around Yu Garden and walk the Bund as the lights come on.'],
      ['Suzhou gardens', 'Take the train to Suzhou. Visit the Humble Administrator’s Garden and follow a canal before returning to Shanghai.'],
      ['Hangzhou’s West Lake', 'Travel to Hangzhou by train. Walk a stretch of the Su Causeway and stop for tea before the return journey.'],
      ['Depart Shanghai', 'Leave time to reach the airport or rail station on your ticket.']
    ]
  },
  zh: {
    title: '上海、苏州与杭州',
    headline: '江南园林与西湖',
    cities: '上海 · 苏州 · 杭州',
    alt: '杭州西湖上夕阳映照的亭子',
    summary: '连住上海四晚，分别坐高铁去苏州逛园林、到杭州看西湖，不用每天换酒店。',
    itinerary: [
      ['抵达上海', '入住酒店，接下来四晚都住在上海。'],
      ['豫园与外滩', '白天逛豫园一带的老街，傍晚沿外滩散步，看浦江两岸亮灯。'],
      ['苏州一日', '坐高铁去苏州，游拙政园，沿河散步，晚上返回上海。'],
      ['杭州一日', '乘高铁去杭州，在西湖边走一段苏堤，坐下来喝杯茶再回上海。'],
      ['上海返程', '根据离开的机场或车站，留足路上的时间。']
    ]
  }
};

export const sichuan = {
  id: 'chengdu-chongqing-6-days',
  group: 'multi',
  days: 6,
  image: 'panda.jpg',
  en: {
    title: 'Chengdu & Chongqing',
    headline: 'Pandas and river lights',
    cities: 'Chengdu · Chongqing',
    alt: 'A giant panda eating bamboo at the Chengdu Panda Base',
    summary: 'Spend a morning with the pandas, linger over tea in Chengdu and see Chongqing’s riverfront at dusk.',
    itinerary: [
      ['Arrive in Chengdu', 'Leave the first evening free for dinner near your hotel.'],
      ['A morning with pandas', 'Visit the Chengdu Research Base of Giant Panda Breeding, then take the afternoon at your own pace.'],
      ['Old Chengdu', 'Explore the Kuanzhai Alleys and pause at a local teahouse.'],
      ['Train to Chongqing', 'Take a high-speed train to Chongqing and explore the streets near your hotel.'],
      ['The river at dusk', 'Consider a ride on the Yangtze River Cableway. See the lights of Hongyadong from the riverfront in the evening.'],
      ['Depart Chongqing', 'Continue by rail or fly home from Chongqing.']
    ]
  },
  zh: {
    title: '成都与重庆',
    headline: '熊猫与山城夜色',
    cities: '成都 · 重庆',
    alt: '成都大熊猫繁育研究基地里吃竹子的大熊猫',
    summary: '上午看大熊猫，下午在成都茶馆慢坐，再乘高铁去重庆看两江夜色。',
    itinerary: [
      ['抵达成都', '入住后在酒店附近找一家喜欢的餐馆，轻松度过第一晚。'],
      ['探访大熊猫', '上午游览成都大熊猫繁育研究基地，下午自由活动。'],
      ['宽窄巷子', '沿老街散步，到茶馆喝一碗盖碗茶。'],
      ['成都到重庆', '乘高铁到重庆，放好行李后到附近街区走走。'],
      ['两江夜色', '白天可选乘长江索道，傍晚到江边欣赏洪崖洞夜景。'],
      ['重庆返程', '从重庆乘机离开，或坐高铁继续旅行。']
    ]
  }
};

export const guangdong = {
  id: 'guangzhou-shenzhen-4-days',
  group: 'multi',
  days: 4,
  image: 'canton.jpg',
  en: {
    title: 'Guangzhou & Shenzhen',
    headline: 'Dim sum and Shenzhen Bay',
    cities: 'Guangzhou · Shenzhen',
    alt: 'Canton Tower lit up beside the Pearl River in Guangzhou',
    summary: 'Share dim sum in Guangzhou, admire the carved halls of the Chen Clan Academy and walk beside Shenzhen Bay.',
    itinerary: [
      ['Arrive in Guangzhou', 'Settle in and take an evening walk along the Pearl River if time allows.'],
      ['A taste of Guangzhou', 'Start with dim sum, explore the Chen Clan Ancestral Hall and finish with views of Canton Tower.'],
      ['Shenzhen Bay', 'Take the train to Shenzhen. Spend the afternoon walking or resting in Shenzhen Bay Park.'],
      ['Depart Shenzhen', 'Leave from Shenzhen or allow time for the journey back to Guangzhou.']
    ]
  },
  zh: {
    title: '广州与深圳',
    headline: '广式早茶与深圳湾',
    cities: '广州 · 深圳',
    alt: '珠江边亮起灯光的广州塔',
    summary: '从一桌广式早茶开始，细看陈家祠的雕刻，再去深圳湾吹海风。',
    itinerary: [
      ['抵达广州', '入住后若时间充裕，可到珠江边散步。'],
      ['老广风味', '早上喝茶吃点心，白天逛陈家祠，晚上看广州塔亮灯。'],
      ['深圳湾漫步', '乘火车前往深圳，在深圳湾公园沿海散步，走累了就坐下看海。'],
      ['深圳返程', '从深圳离开，如已预订广州返程机票，请预留回广州的时间。']
    ]
  }
};
