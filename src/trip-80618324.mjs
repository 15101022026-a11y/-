// Day numbers start at 1. Stops use [name, notes, gallery index, optional guide ID].
// https://www.trip.com/package-tours/detail/from-shanghai-2/shanghai-group-tour-80618324/
export const trip = {
  id: '80618324',
  days: 10,
  city: 'shanghai-xian-beijing',
  keywords: '上海 西安 北京 沪进京出 滬進京出 玉佛寺 豫园 豫園 城隍庙 城隍廟 南京路步行街 外滩 外灘 黄浦江游船 黃浦江遊船 西安城墙 西安城牆 永宁门 永寧門 回民街 大慈恩寺 大雁塔 兵马俑 兵馬俑 天坛 天壇 天安门广场 天安門廣場 故宫 故宮 紫禁城 景山公园 景山公園 八达岭长城 八達嶺長城 鸟巢 鳥巢 水立方 颐和园 頤和園 北京烤鸭 北京烤鴨 高铁 高鐵 英语导游 英語導遊 Shanghai Xi’an Xian Beijing Jade Buddha Temple Yu Garden City God Temple Nanjing Road Bund Huangpu River cruise City Wall Yongning Gate Muslim Quarter Wild Goose Pagoda Terracotta Army Warriors Temple of Heaven Tiananmen Square Palace Museum Forbidden City Jingshan Badaling Great Wall Bird’s Nest Water Cube Summer Palace Peking duck high-speed rail English guide',
  en: {
    title: 'Shanghai, Xi’an & Beijing by Rail',
    pageTitle: '10-Day Shanghai, Xi’an & Beijing Tour | Huangpu Cruise, Terracotta Army & Badaling',
    duration: '10 days / 9 nights',
    label: 'Shanghai to Beijing · Group tour',
    lead: 'Walk along the Bund, then see both sides of Shanghai from a Huangpu River boat. Two high-speed trains take you inland to Xi’an and on to Beijing, with time for the Terracotta Army, the Forbidden City and a cable car ride up the Great Wall at Badaling.',
    teaser: 'Cruise the Huangpu River, walk Xi’an’s city wall and climb the Great Wall at Badaling. Start in Shanghai and finish in Beijing with a roast duck lunch on your last full day.',
    features: ['Up to 10 guests, no shopping stops', 'English-speaking guide', '9 nights in four-diamond hotels with breakfast', 'Two high-speed rail journeys and airport transfers'],
    gallery: [
      ['shanghai.jpg', 'Shanghai’s Pudong skyline reflected in the Huangpu River at night', 'Shanghai waterfront'],
      ['terracotta.jpg', 'Rows of terracotta soldiers in Xi’an', 'Terracotta Army'],
      ['temple.jpg', 'Hall of Prayer for Good Harvests in Beijing', 'Temple of Heaven'],
      ['forbidden-city.jpg', 'Palace buildings inside Beijing’s Forbidden City', 'The Palace Museum'],
      ['great-wall.jpg', 'The Great Wall winding over mountain ridges', 'Great Wall of China']
    ],
    highlights: [
      [3, 0, 'See Shanghai from the river', 'Walk past the façades of the old banks along the Bund. From the boat, look across to the towers of Lujiazui and watch the bend in the river bring both banks into view.'],
      [5, 1, 'Look closely at the Terracotta Army', 'Allow about three hours for the museum. Look down the ranks of soldiers, then compare the hairstyles, armour and expressions of individual figures.'],
      [8, 4, 'Ride the cable car at Badaling', 'Take the cable car up and back, with time to walk between watchtowers. In the afternoon, see the Bird’s Nest and Water Cube from outside.']
    ],
    itinerary: [
      ['Arrive in Shanghai', 'Meet your driver at Hongqiao or Pudong airport. Settle in at the hotel before a welcome dinner of Shanghainese dishes.'],
      ['Jade Buddha Temple and the old town', 'Spend the morning in the temple courtyards. After lunch, explore Yu Garden and the streets around the City God Temple.'],
      ['Nanjing Road, the Bund and a river cruise', 'Browse Nanjing Road at your own pace. Walk along the Bund after lunch and board a sightseeing boat on the Huangpu.'],
      ['High-speed train to Xi’an', 'Travel west from Shanghai to Xi’an. Climb the city wall at Yongning Gate and spend the evening in the Muslim Quarter.'],
      ['Giant Wild Goose Pagoda and Terracotta Army', 'Visit Da Ci’en Temple in the morning, then spend the afternoon exploring the burial pits of China’s first emperor.'],
      ['High-speed train to Beijing and the Temple of Heaven', 'Meet your driver at Beijing West station. In the afternoon, visit the grounds where emperors once prayed for the harvest.'],
      ['Tiananmen Square, Forbidden City and Jingshan', 'Cross the square, explore the imperial courtyards and climb the hill in Jingshan Park for a view over the palace roofs.'],
      ['Badaling and Beijing Olympic Park', 'Ride the cable car at the Great Wall. Back in Beijing, compare the architecture of the two Olympic venues from outside.'],
      ['Summer Palace and a roast duck lunch', 'Walk the lakeside paths of the imperial garden. Share a Peking duck lunch, then enjoy a free afternoon in Beijing.'],
      ['Depart from Beijing', 'Have breakfast at the hotel. Your driver will take you to Beijing Capital or Beijing Daxing airport for your flight.']
    ],
    timeline: [
      [
        ['On arrival', 'Airport pickup in Shanghai', '', 'Meet your driver at Shanghai Hongqiao or Pudong International Airport for the transfer to your hotel. Have breakfast and lunch at your own expense.'],
        ['18:00', 'Shanghainese welcome dinner', 'About 1 hr 30 min', 'Join your group for a first taste of the city’s home-style cooking.', [
          ['Shanghai cuisine', 'Local cooks often simmer dishes slowly in soy sauce and sugar. Look for the deep amber glaze this gives a braise.']
        ]]
      ],
      [
        ['08:30', 'Hotel breakfast', 'About 30 min', 'Have breakfast at the hotel before leaving for the temple.'],
        ['09:30', 'Jade Buddha Temple', 'About 2 hours', 'Explore the temple with your guide and look closely at its jade sculpture.', [
          ['Jade Buddha Temple', 'The temple takes its name from its jade Buddhas. Notice how daylight in the courtyards gives way to softer light inside the halls.', null, 'jade']
        ]],
        ['11:30', 'Group lunch', 'About 1 hour', 'Have lunch together before continuing to the old town.'],
        ['13:30', 'Yu Garden and City God Temple district', 'About 3 hr 30 min', 'Follow the paths through Yu Garden, then visit the City God Temple and the surrounding streets.', [
          ['Yu Garden', 'Openings in the garden walls frame small views of rocks, ponds and pavilions. The scene changes as you turn each corner.', null, 'yuyuan'],
          ['City God Temple district', 'The temple honours the guardian of the city. Outside its courtyards, food stalls and shopfronts line the lanes of the old town.', null, 'citygod']
        ]],
        ['17:00', 'Group dinner', 'About 1 hour', 'Join the group for dinner and return to your Shanghai hotel.']
      ],
      [
        ['08:30', 'Hotel breakfast', 'About 30 min', 'Start the morning at your hotel in Shanghai.'],
        ['09:30', 'Nanjing Road Pedestrian Street', 'About 2 hours', 'Meet your guide on Nanjing Road. From 10:00, spend about 90 minutes exploring independently. Guide services, transport and tickets are not included during free time.', [
          ['Nanjing Road', 'Look above the signs and shop windows to find the columns and ornate façades of Shanghai’s early department stores.', null, 'nanroad']
        ]],
        ['12:00', 'Group lunch', 'About 1 hour', 'Meet up for lunch before heading to the waterfront.'],
        ['13:00', 'Walk the Bund and cruise the Huangpu', 'About 3 hours in total', 'Walk the riverfront promenade, then board a sightseeing boat. The time shown covers the walk and the cruise together.', [
          ['The Bund', 'On the west bank, old banks and trading houses face the river. Look across the water to find the Oriental Pearl Tower among the skyscrapers of Lujiazui.', 0, 'bund'],
          ['Huangpu River', 'From the water you can follow the sweep of the river and see how the towers on the east bank line up and separate as the boat moves.']
        ]],
        ['17:00', 'Group dinner', 'About 1 hour', 'Enjoy your final dinner in Shanghai before tomorrow’s early train.']
      ],
      [
        ['06:30', 'Breakfast and departure for the station', 'Breakfast about 30 min', 'Have an early breakfast and travel to Shanghai Hongqiao railway station.'],
        ['08:55', 'Shanghai Hongqiao to Xi’an North', 'Sample train G94 · 08:55–14:34', 'Travel in second class. Lunch on the train is at your own expense. Follow the train number and times on your final confirmation and ticket.'],
        ['16:30', 'Xi’an City Wall at Yongning Gate', 'About 1 hour', 'Meet your driver at the station and transfer into town. Climb the south gate for a walk along the wall.', [
          ['Yongning Gate', 'The south gate is part of Xi’an’s Ming dynasty defences. From the top, follow the broad walkway past the battlements and look down over the moat.', null, 'xawall']
        ]],
        ['18:00', 'Dinner in the Muslim Quarter', 'About 1 hour', 'Join the group for dinner among the busy lanes of the Muslim Quarter.', [
          ['Muslim Quarter', 'The streets around the neighbourhood’s mosques are known for wheat breads, grilled meats and local snacks. You can often see the flatbreads being made at the shopfronts.', null, 'muslim']
        ]]
      ],
      [
        ['08:30', 'Hotel breakfast', 'About 30 min', 'Have breakfast before setting out for Da Ci’en Temple.'],
        ['10:00', 'Da Ci’en Temple and the Giant Wild Goose Pagoda', 'About 2 hours', 'Visit the temple halls with your guide and photograph the pagoda from the grounds.', [
          ['Giant Wild Goose Pagoda', 'Built to house Buddhist texts brought back by the monk Xuanzang, the square brick pagoda rises above the temple in a series of narrowing tiers.', null, 'goose']
        ]],
        ['12:00', 'Group lunch', 'About 1 hour', 'Have lunch before the afternoon museum visit.'],
        ['13:30', 'Emperor Qinshihuang’s Mausoleum Site Museum', 'About 3 hours', 'Explore the Terracotta Army with your guide. Advance reservations are limited. If tickets cannot be secured, the alternative is Han Yangling.', [
          ['Terracotta Army', 'From the edge of the excavated pits, look down the lines of infantry. The spacing of the ranks and the detail in the armour are easiest to see from different angles.', 1, 'army']
        ]],
        ['17:30', 'Group dinner', 'About 1 hour', 'Have dinner and spend a second night in Xi’an.']
      ],
      [
        ['07:00', 'Breakfast and transfer to Xi’an North', 'Breakfast about 1 hour', 'Have breakfast at the hotel before heading to the station.'],
        ['09:10', 'Xi’an North to Beijing West', 'Sample train G366 · 09:10–13:30', 'Travel in second class. Buy lunch on the train or bring your own. Your final confirmation and ticket give the actual departure and arrival times.'],
        ['14:30', 'Temple of Heaven', 'About 2 hours', 'Your driver meets you at Beijing West. Continue to the Temple of Heaven to see the ceremonial buildings and the Hall of Prayer for Good Harvests.', [
          ['Hall of Prayer for Good Harvests', 'Emperors of the Ming and Qing dynasties came here to pray for a good harvest. Three tiers of blue roof tiles top the circular hall on a white stone terrace.', 2, 'heaven']
        ]],
        ['17:30', 'Group dinner', 'About 1 hour', 'Have dinner and settle into your hotel for the first of four nights in Beijing.']
      ],
      [
        ['08:30', 'Hotel breakfast', 'About 30 min', 'Have breakfast before leaving for Tiananmen Square.'],
        ['09:45', 'Tiananmen Square', 'About 1 hr 15 min', 'Walk around the square and get your bearings along Beijing’s central axis.', [
          ['Tiananmen Square', 'Stand near the Monument to the People’s Heroes and face north towards Tiananmen Gate. The Great Hall of the People is to the west and the National Museum to the east.', null, 'tiananmen']
        ]],
        ['11:30', 'Group lunch', 'About 1 hour', 'Stop for lunch before the palace visit.'],
        ['13:00', 'The Forbidden City', 'About 3 hours', 'Explore the Palace Museum with your guide. If a reservation cannot be secured, your guide will take you to Beihai and Jingshan parks instead. The palace admission fee is not refunded.', [
          ['The Palace Museum', 'The Ming and Qing imperial residence grew around a central line of gates and halls. Notice how the wide ceremonial courtyards give way to smaller living quarters.', 3, 'palace']
        ]],
        ['16:00', 'Jingshan Park', 'About 1 hour', 'Walk up the hill just north of the Forbidden City for a view back across the palace.', [
          ['Wanchun Pavilion', 'Look south from the pavilion to follow the ridge lines of the palace roofs along Beijing’s central axis.', null, 'jingshan']
        ]],
        ['17:30', 'Group dinner', 'About 1 hour', 'Meet for dinner before returning to the hotel.']
      ],
      [
        ['08:00', 'Breakfast and drive to Badaling', 'Breakfast about 30 min', 'Have breakfast at the hotel and drive out to the mountains.'],
        ['10:00', 'Badaling Great Wall', 'About 3 hours', 'A round-trip cable car ride is included. Once on the wall, choose a comfortable pace for the sloping paths and steps.', [
          ['Badaling Great Wall', 'From a watchtower, trace the line of the wall over the ridges. The path rises and dips sharply between the towers.', 4, 'badaling']
        ]],
        ['13:30', 'Group lunch', 'About 1 hour', 'Have lunch before the afternoon visit to the Olympic venues.'],
        ['14:30', 'Olympic Park exterior views', 'About 1 hour', 'Walk through the park and stop for photos outside the two venues. The tour does not enter the stadiums.', [
          ['Bird’s Nest and Water Cube', 'The exposed steel frame of Beijing’s National Stadium faces the bubble-like outer panels of the National Aquatics Center.', null, 'olympic']
        ]],
        ['17:30', 'Group dinner', 'About 1 hour', 'Have dinner together before returning to the hotel.']
      ],
      [
        ['08:30', 'Hotel breakfast', 'About 30 min', 'Start your last full day with breakfast in Beijing.'],
        ['10:00', 'Summer Palace', 'About 2 hours', 'Walk through the lakeside garden, following the Long Corridor and looking up towards the Tower of Buddhist Incense.', [
          ['Kunming Lake and the Long Corridor', 'The covered walkway runs along the lake at the foot of Longevity Hill. Look up at the painted beams, then through the columns to the water.', null, 'summer']
        ]],
        ['12:30', 'Peking duck lunch', 'About 1 hr 30 min', 'Try duck roasted over fruitwood with traditional Beijing accompaniments.'],
        ['Afternoon', 'Free time in Beijing', '', 'Explore independently or relax at the hotel. Make your own dinner arrangements.']
      ],
      [
        ['Morning', 'Breakfast and checkout', 'Breakfast about 30 min', 'Have breakfast at the hotel, collect your luggage and confirm the meeting time with your driver.'],
        ['For your flight', 'Transfer to the airport', '', 'Travel to Beijing Capital or Beijing Daxing International Airport. Lunch and dinner are at your own expense.']
      ]
    ],
    services: [
      ['Welcome dinner included. Breakfast and lunch at your own expense.', 'Four-diamond hotel in Shanghai'],
      ['Breakfast, lunch and dinner included', 'Four-diamond hotel in Shanghai'],
      ['Breakfast, lunch and dinner included', 'Four-diamond hotel in Shanghai'],
      ['Breakfast and dinner included. Lunch at your own expense.', 'Four-diamond hotel in Xi’an'],
      ['Breakfast, lunch and dinner included', 'Four-diamond hotel in Xi’an'],
      ['Breakfast and dinner included. Lunch at your own expense.', 'Four-diamond hotel in Beijing'],
      ['Breakfast, lunch and dinner included', 'Four-diamond hotel in Beijing'],
      ['Breakfast, lunch and dinner included', 'Four-diamond hotel in Beijing'],
      ['Breakfast and roast duck lunch included. Dinner at your own expense.', 'Four-diamond hotel in Beijing'],
      ['Breakfast included. Lunch and dinner at your own expense.', '']
    ],
    includes: [
      'Nine nights in four-diamond hotels, daily breakfast from Day 2 and the lunches and dinners listed in the itinerary.',
      'English-speaking guide, local transfers, pickup at Shanghai Hongqiao or Pudong airport and drop-off at Beijing Capital or Daxing airport.',
      'Second-class high-speed train tickets from Shanghai to Xi’an and from Xi’an to Beijing.',
      'Huangpu River cruise, round-trip cable car at Badaling and main admission to the listed attractions, subject to reservations.'
    ],
    excludes: [
      'Travel to Shanghai and onward travel from Beijing, plus transfers outside the listed airports.',
      'Breakfast and lunch on Day 1, lunch on Days 4 and 6, dinner on Day 9, and lunch and dinner on Day 10.',
      'Transport, tickets and guiding during independent visits, and admission to the Olympic venues.'
    ],
    info: [
      ['Which airports are covered?', 'Pickup is available at Shanghai Hongqiao and Pudong airports. The departure transfer serves Beijing Capital and Daxing airports. Please confirm your flights and pickup times in advance.'],
      ['Are the train times fixed?', 'G94 and G366 are examples. Both journeys are in second class. Check the train numbers, stations and times on your final confirmation and issued tickets.'],
      ['What if Terracotta Army tickets are unavailable?', 'Places are limited. If a reservation falls through or special circumstances prevent the visit, the group visits Han Yangling instead. The adult admission fee for the Terracotta Army is refunded.'],
      ['What if the Forbidden City is fully booked?', 'The alternative is a guided visit to Beihai and Jingshan parks. The palace admission fee is not refunded under this arrangement.'],
      ['Which section of the Great Wall will we visit?', 'Day 8 takes you to Badaling with a round-trip cable car ride. The visit to the Bird’s Nest and Water Cube later that day is outdoors only.']
    ],
    lodgingText: 'Three nights in Shanghai, two in Xi’an and four in Beijing, all in four-diamond hotels. Your final confirmation lists the hotels, subject to availability.',
    mealText: 'Nine hotel breakfasts, six lunches and eight dinners are included. Special meals include a Shanghainese welcome dinner and Peking duck on Day 9. Lunch on both train journeys is at your own expense.',
    terms: 'Up to 10 guests with no shopping stops. Times are local and approximate. Your final confirmation and issued tickets determine train times, hotel arrangements and reserved visits.'
  },
  zh: {
    title: '从上海到北京，途经西安',
    pageTitle: '上海、西安、北京 10 天 9 晚跟团游｜黄浦江游船、兵马俑与八达岭长城',
    duration: '10 天 9 晚',
    label: '上海出发 · 北京结束 · 跟团游',
    lead: '在外滩看沿江老建筑，再坐船从黄浦江上看两岸。两段高铁把上海、西安和北京连起来。先登西安城墙、看兵马俑，再走进故宫，乘缆车登上八达岭长城。',
    teaser: '从上海的黄浦江游船到西安的古城墙，最后在北京登八达岭长城，吃一顿果木烤鸭。上海接机，北京送机。',
    features: ['最多 10 人，无购物安排', '英语导游', '9 晚四钻酒店，含早餐', '两段高铁二等座及机场接送'],
    gallery: [
      ['shanghai.jpg', '夜色中上海浦东的灯光倒映在黄浦江上', '上海浦江夜景'],
      ['terracotta.jpg', '西安兵马俑坑里排列整齐的陶俑', '秦始皇兵马俑'],
      ['temple.jpg', '北京天坛祈年殿', '天坛'],
      ['forbidden-city.jpg', '北京故宫内的宫殿建筑', '故宫博物院'],
      ['great-wall.jpg', '沿山脊起伏的长城', '长城']
    ],
    highlights: [
      [3, 0, '坐船看黄浦江两岸', '沿外滩走一段，近看老银行的石柱和门廊。上船后再回望江岸，陆家嘴的高楼和外滩的老建筑一同映入眼帘。'],
      [5, 1, '在俑坑边看秦军列阵', '留出约 3 小时看兵马俑。从坑边先看整齐的队列，再细看陶俑的发髻、铠甲和表情。'],
      [8, 4, '乘缆车登八达岭长城', '含往返缆车。登城后沿着山势在敌楼之间走走，下午回到市区，在鸟巢和水立方外拍照。']
    ],
    itinerary: [
      ['抵达上海，品尝本帮菜', '在虹桥或浦东机场与司机会合。到酒店安顿好行李，晚上和团友一起吃本帮菜。'],
      ['玉佛禅寺、豫园与城隍庙', '上午走进玉佛禅寺的殿堂院落。午后游豫园，再到城隍庙一带逛老街。'],
      ['南京路、外滩与黄浦江游船', '上午在南京路步行街自由逛逛。午餐后沿外滩散步，再乘游船从江面看浦东和浦西。'],
      ['高铁到西安，登城墙逛回民街', '从上海虹桥坐高铁到西安北站。下午从永宁门登上古城墙，傍晚在回民街用餐。'],
      ['大慈恩寺、大雁塔与兵马俑', '上午在大慈恩寺看大雁塔，下午到秦始皇帝陵博物院看俑坑里的军阵。'],
      ['高铁进京，游天坛', '从西安北站到北京西站。司机接站后送往天坛，看明清皇帝祭天祈谷的地方。'],
      ['天安门广场、故宫与景山', '从天安门广场走到故宫的重重院落，再登上景山，回望中轴线上的宫殿屋顶。'],
      ['八达岭长城与奥林匹克公园', '乘缆车登长城，沿敌楼看山脊。下午回到市区，从外面看鸟巢和水立方。'],
      ['颐和园与北京烤鸭', '沿昆明湖走长廊，看万寿山上的佛香阁。中午品尝北京烤鸭，下午自由安排。'],
      ['北京送机，结束行程', '酒店早餐后整理行李，按约定时间前往首都机场或大兴机场。']
    ],
    timeline: [
      [
        ['抵达时', '上海机场接机', '', '在上海虹桥国际机场或浦东国际机场与司机会合，乘车前往酒店。当天早餐、午餐自理。'],
        ['18:00', '本帮菜欢迎晚餐', '约 1 小时 30 分钟', '和团友围桌用餐，尝尝上海人熟悉的家常风味。', [
          ['上海本帮菜', '本帮菜的红烧做法常用酱油和糖慢慢收汁，留意菜肴表面那层浓亮的酱色。']
        ]]
      ],
      [
        ['08:30', '酒店早餐', '约 30 分钟', '在酒店用过早餐，出发前往玉佛禅寺。'],
        ['09:30', '参观玉佛禅寺', '约 2 小时', '跟导游走过寺院的庭院和殿堂，近看玉雕佛像。', [
          ['玉佛禅寺', '寺院因供奉玉佛而得名。从明亮的院子走进殿堂，可以留意柔和的光线如何衬出玉石的质感。', null, 'jade']
        ]],
        ['11:30', '团队午餐', '约 1 小时', '一起用午餐，之后前往上海老城厢。'],
        ['13:30', '豫园与城隍庙老街', '约 3 小时 30 分钟', '沿小径逛豫园，再到城隍庙和周边街巷散步。', [
          ['豫园', '园墙上的洞门和花窗把假山、水池、亭阁框成一幅幅小景。转过一道弯，同一座亭子又换了角度。', null, 'yuyuan'],
          ['城隍庙街区', '庙里供奉守护城池的城隍。走出庙门，两旁的老铺和小吃摊连成热闹的街市。', null, 'citygod']
        ]],
        ['17:00', '团队晚餐', '约 1 小时', '晚餐后返回上海酒店休息。']
      ],
      [
        ['08:30', '酒店早餐', '约 30 分钟', '在上海酒店享用早餐。'],
        ['09:30', '南京路步行街', '约 2 小时', '跟导游来到步行街，10:00 起有约 1 小时 30 分钟自由活动。自由活动期间不含导游、交通和门票。', [
          ['南京路步行街', '从橱窗和招牌往上看，老百货公司的立柱、窗框和屋檐还保留着早年商业街的模样。', null, 'nanroad']
        ]],
        ['12:00', '团队午餐', '约 1 小时', '集合用餐，之后前往江边。'],
        ['13:00', '漫步外滩，乘黄浦江游船', '全程约 3 小时', '先沿外滩步道看建筑群，再乘观光船游黄浦江。时长包含岸上步行和乘船。', [
          ['外滩', '黄浦江西岸的老银行和商行面朝江面。隔江看过去，东方明珠就立在陆家嘴的高楼之间。', 0, 'bund'],
          ['黄浦江游船', '船沿江湾转弯时，浦东的几座高楼会从彼此遮挡到渐渐分开，在江面上能看清两岸不同的轮廓。']
        ]],
        ['17:00', '团队晚餐', '约 1 小时', '在上海吃晚餐，回酒店准备明早乘高铁。']
      ],
      [
        ['06:30', '早餐后前往上海虹桥站', '早餐约 30 分钟', '在酒店用早餐后，带上行李前往高铁站。'],
        ['08:55', '高铁从上海虹桥到西安北', '参考车次 G94 · 08:55–14:34', '乘高铁二等座前往西安，车上午餐自理。实际车次和时间以确认单及出票信息为准。'],
        ['16:30', '从永宁门登西安城墙', '约 1 小时', '司机在西安北站接站，乘车进城。下午从南门登上城墙，沿城头散步。', [
          ['永宁门', '永宁门是西安明城墙的南门。站上城头，一侧是沿城延伸的垛口，向下还能看到环城的护城河。', null, 'xawall']
        ]],
        ['18:00', '回民街晚餐', '约 1 小时', '在回民街一带和团友用餐，逛逛热闹的小巷。', [
          ['回民街', '清真寺周围的街巷聚集着做面食、烤肉和小吃的店铺。走过饼铺，常能看见师傅当街揉面打馍。', null, 'muslim']
        ]]
      ],
      [
        ['08:30', '酒店早餐', '约 30 分钟', '早餐后出发去大慈恩寺。'],
        ['10:00', '大慈恩寺与大雁塔', '约 2 小时', '跟导游参观寺院殿堂，在院内拍摄大雁塔。', [
          ['大雁塔', '这座方形砖塔最初为保存玄奘带回的佛经等而建。站在院中抬头看，塔身逐层收窄，高出周围的殿宇。', null, 'goose']
        ]],
        ['12:00', '团队午餐', '约 1 小时', '用过午餐，前往秦始皇帝陵博物院。'],
        ['13:30', '参观秦始皇兵马俑', '约 3 小时', '跟导游参观俑坑。博物院需提前预约，名额有限。未能预约时改游汉阳陵。', [
          ['秦始皇帝陵博物院', '站在发掘坑边，先顺着步兵的队列向远处看，再换个角度细看前排陶俑身上的甲片。', 1, 'army']
        ]],
        ['17:30', '团队晚餐', '约 1 小时', '晚餐后返回酒店，在西安住第二晚。']
      ],
      [
        ['07:00', '早餐后前往西安北站', '早餐约 1 小时', '在酒店用早餐，随后带行李前往车站。'],
        ['09:10', '高铁从西安北到北京西', '参考车次 G366 · 09:10–13:30', '乘高铁二等座进京。午餐自理，可提前准备简餐。实际车次和时间以确认单及出票信息为准。'],
        ['14:30', '天坛公园', '约 2 小时', '司机在北京西站接站，随后前往天坛，参观祭天建筑群和祈年殿。', [
          ['祈年殿', '明清两代皇帝曾在这里祈求五谷丰登。圆形大殿立在白石台基上，三重蓝色琉璃瓦屋顶层层向上收拢。', 2, 'heaven']
        ]],
        ['17:30', '团队晚餐', '约 1 小时', '晚餐后入住酒店，接下来在北京连住四晚。']
      ],
      [
        ['08:30', '酒店早餐', '约 30 分钟', '在酒店用早餐后前往天安门广场。'],
        ['09:45', '天安门广场', '约 1 小时 15 分钟', '在广场上散步，辨认中轴线两侧的地标。', [
          ['天安门广场', '在人民英雄纪念碑附近面向北侧的天安门城楼，西边是人民大会堂，东边是中国国家博物馆。', null, 'tiananmen']
        ]],
        ['11:30', '团队午餐', '约 1 小时', '午餐后前往故宫。'],
        ['13:00', '故宫博物院', '约 3 小时', '跟导游参观故宫。如未能预约，下午改游北海公园和景山公园，故宫门票费不退。', [
          ['紫禁城', '明清皇宫沿中轴线排开一道道宫门和殿宇。从外朝走向内廷，可以感受到开阔的典礼庭院渐渐变为较小的起居院落。', 3, 'palace']
        ]],
        ['16:00', '登景山看故宫', '约 1 小时', '从故宫北面登上景山，回望刚刚走过的宫殿。', [
          ['万春亭', '从山顶万春亭朝南看，顺着层层金色屋脊，可以辨认故宫各座大殿在中轴线上的位置。', null, 'jingshan']
        ]],
        ['17:30', '团队晚餐', '约 1 小时', '晚餐后乘车回酒店。']
      ],
      [
        ['08:00', '早餐后前往八达岭', '早餐约 30 分钟', '在酒店用过早餐，乘车出发前往长城。'],
        ['10:00', '八达岭长城', '约 3 小时', '含往返缆车。上城后有坡道和台阶，可以按自己的体力选择步行节奏。', [
          ['八达岭长城', '站在敌楼旁，能看见城墙沿着山脊上下起伏。走到下一段，脚下的坡度和眼前的山势也会跟着变化。', 4, 'badaling']
        ]],
        ['13:30', '团队午餐', '约 1 小时', '午餐后前往奥林匹克公园。'],
        ['14:30', '外观鸟巢和水立方', '约 1 小时', '在公园内步行拍照，从外面看两座奥运场馆，不进入场馆内部。', [
          ['鸟巢和水立方', '国家体育场外层是交织的钢构件。对面国家游泳中心的外墙则由一块块气泡状的膜结构组成。', null, 'olympic']
        ]],
        ['17:30', '团队晚餐', '约 1 小时', '和团友一起吃晚餐，随后回酒店休息。']
      ],
      [
        ['08:30', '酒店早餐', '约 30 分钟', '吃过早餐，前往颐和园。'],
        ['10:00', '颐和园', '约 2 小时', '在皇家园林里沿湖散步，走一段长廊，抬头看万寿山上的佛香阁。', [
          ['昆明湖与长廊', '长廊沿着万寿山南麓的湖岸展开。抬头能看梁上的彩画，转身从廊柱之间望出去就是昆明湖。', null, 'summer']
        ]],
        ['12:30', '北京烤鸭午餐', '约 1 小时 30 分钟', '品尝果木烤鸭，搭配传统京味小菜。'],
        ['下午', '北京自由活动', '', '可自行逛逛或回酒店休息，晚餐自理。']
      ],
      [
        ['上午', '酒店早餐与退房', '早餐约 30 分钟', '在酒店吃早餐，收好行李，和司机核对会合时间。'],
        ['按航班安排', '北京送机', '', '乘车前往北京首都国际机场或北京大兴国际机场，结束行程。午餐、晚餐自理。']
      ]
    ],
    services: [
      ['含欢迎晚餐，早餐、午餐自理', '上海四钻酒店'],
      ['含早、午、晚餐', '上海四钻酒店'],
      ['含早、午、晚餐', '上海四钻酒店'],
      ['含早餐、晚餐，午餐自理', '西安四钻酒店'],
      ['含早、午、晚餐', '西安四钻酒店'],
      ['含早餐、晚餐，午餐自理', '北京四钻酒店'],
      ['含早、午、晚餐', '北京四钻酒店'],
      ['含早、午、晚餐', '北京四钻酒店'],
      ['含早餐、烤鸭午餐，晚餐自理', '北京四钻酒店'],
      ['含早餐，午餐、晚餐自理', '']
    ],
    includes: [
      '四钻酒店共 9 晚，第 2 天起每天的酒店早餐，以及日程列明的午餐、晚餐。',
      '英语导游、当地用车、上海虹桥或浦东机场接机，以及北京首都或大兴机场送机。',
      '上海至西安、西安至北京两段高铁二等座车票。',
      '黄浦江游船、八达岭长城往返缆车及日程所列参观景点的首道门票，需预约的景点以预约结果为准。'
    ],
    excludes: [
      '前往上海和离开北京的交通费用，以及指定机场以外的接送。',
      '第 1 天早餐和午餐，第 4、6 天午餐，第 9 天晚餐，第 10 天午餐和晚餐。',
      '自由活动期间的交通、门票和导游服务，以及奥运场馆内部参观门票。'
    ],
    info: [
      ['哪些机场可以接送？', '上海可在虹桥、浦东机场接机，北京可送往首都、大兴机场。请提前核对航班和会合时间。'],
      ['两趟高铁的时间固定吗？', 'G94 和 G366 均为参考车次，两段都乘坐二等座。实际车次、车站和时刻以确认单及出票信息为准。'],
      ['兵马俑未能预约怎么办？', '博物院需要提前预约，名额有限。如未能预约或遇特殊情况，改游汉阳陵，退还成人兵马俑门票费用。'],
      ['故宫未能预约怎么办？', '改由导游带领参观北海公园和景山公园。按本线路的安排，故宫门票费用不退。'],
      ['游哪一段长城，含缆车吗？', '第 8 天游八达岭长城，包含往返缆车。当天下午的鸟巢和水立方只看外观。']
    ],
    lodgingText: '上海 3 晚、西安 2 晚、北京 4 晚，均为四钻酒店。具体酒店根据房态安排，以确认单为准。',
    mealText: '含酒店早餐 9 次、午餐 6 次、晚餐 8 次，包括抵达上海当晚的本帮菜和第 9 天的北京烤鸭午餐。两次乘高铁当天的午餐自理。',
    terms: '每团最多 10 人，无购物安排。日程采用当地时间，所列时刻供参考。最终车次、酒店和预约景点以确认单及出票信息为准。'
  },
  hant: {
    title: '從上海到北京，途經西安',
    pageTitle: '上海、西安、北京 10 天 9 晚跟團遊｜黃浦江遊船、兵馬俑與八達嶺長城',
    duration: '10 天 9 晚',
    label: '上海出發 · 北京結束 · 跟團遊',
    lead: '在外灘看沿江老建築，再搭船從黃浦江上看兩岸。兩段高鐵把上海、西安和北京連起來。先登西安城牆、看兵馬俑，再走進故宮，乘纜車登上八達嶺長城。',
    teaser: '從上海的黃浦江遊船到西安的古城牆，最後在北京登八達嶺長城，吃一頓果木烤鴨。上海接機，北京送機。',
    features: ['最多 10 人，無購物安排', '英語導遊', '9 晚四鑽酒店，含早餐', '兩段高鐵二等座及機場接送'],
    gallery: [
      ['shanghai.jpg', '夜色中上海浦東的燈光倒映在黃浦江上', '上海浦江夜景'],
      ['terracotta.jpg', '西安兵馬俑坑裡排列整齊的陶俑', '秦始皇兵馬俑'],
      ['temple.jpg', '北京天壇祈年殿', '天壇'],
      ['forbidden-city.jpg', '北京故宮內的宮殿建築', '故宮博物院'],
      ['great-wall.jpg', '沿山脊起伏的長城', '長城']
    ],
    highlights: [
      [3, 0, '搭船看黃浦江兩岸', '沿外灘走一段，近看老銀行的石柱和門廊。上船後再回望江岸，陸家嘴的高樓和外灘的老建築一同映入眼簾。'],
      [5, 1, '在俑坑邊看秦軍列陣', '留出約 3 小時看兵馬俑。從坑邊先看整齊的隊列，再細看陶俑的髮髻、鎧甲和表情。'],
      [8, 4, '乘纜車登八達嶺長城', '含往返纜車。登城後沿著山勢在敵樓之間走走，下午回到市區，在鳥巢和水立方外拍照。']
    ],
    itinerary: [
      ['抵達上海，品嚐本幫菜', '在虹橋或浦東機場與司機會合。到酒店安頓好行李，晚上和團友一起吃本幫菜。'],
      ['玉佛禪寺、豫園與城隍廟', '上午走進玉佛禪寺的殿堂院落。午後遊豫園，再到城隍廟一帶逛老街。'],
      ['南京路、外灘與黃浦江遊船', '上午在南京路步行街自由逛逛。午餐後沿外灘散步，再乘遊船從江面看浦東和浦西。'],
      ['高鐵到西安，登城牆逛回民街', '從上海虹橋搭高鐵到西安北站。下午從永寧門登上古城牆，傍晚在回民街用餐。'],
      ['大慈恩寺、大雁塔與兵馬俑', '上午在大慈恩寺看大雁塔，下午到秦始皇帝陵博物院看俑坑裡的軍陣。'],
      ['高鐵進京，遊天壇', '從西安北站到北京西站。司機接站後送往天壇，看明清皇帝祭天祈穀的地方。'],
      ['天安門廣場、故宮與景山', '從天安門廣場走到故宮的重重院落，再登上景山，回望中軸線上的宮殿屋頂。'],
      ['八達嶺長城與奧林匹克公園', '乘纜車登長城，沿敵樓看山脊。下午回到市區，從外面看鳥巢和水立方。'],
      ['頤和園與北京烤鴨', '沿昆明湖走長廊，看萬壽山上的佛香閣。中午品嚐北京烤鴨，下午自由安排。'],
      ['北京送機，結束行程', '酒店早餐後整理行李，按約定時間前往首都機場或大興機場。']
    ],
    timeline: [
      [
        ['抵達時', '上海機場接機', '', '在上海虹橋國際機場或浦東國際機場與司機會合，搭車前往酒店。當天早餐、午餐自理。'],
        ['18:00', '本幫菜歡迎晚餐', '約 1 小時 30 分鐘', '和團友圍桌用餐，嚐嚐上海人熟悉的家常風味。', [
          ['上海本幫菜', '本幫菜的紅燒做法常用醬油和糖慢慢收汁，留意菜餚表面那層濃亮的醬色。']
        ]]
      ],
      [
        ['08:30', '酒店早餐', '約 30 分鐘', '在酒店用過早餐，出發前往玉佛禪寺。'],
        ['09:30', '參觀玉佛禪寺', '約 2 小時', '跟導遊走過寺院的庭院和殿堂，近看玉雕佛像。', [
          ['玉佛禪寺', '寺院因供奉玉佛而得名。從明亮的院子走進殿堂，可以留意柔和的光線如何襯出玉石的質感。', null, 'jade']
        ]],
        ['11:30', '團體午餐', '約 1 小時', '一起用午餐，之後前往上海老城廂。'],
        ['13:30', '豫園與城隍廟老街', '約 3 小時 30 分鐘', '沿小徑逛豫園，再到城隍廟和周邊街巷散步。', [
          ['豫園', '園牆上的洞門和花窗把假山、水池、亭閣框成一幅幅小景。轉過一道彎，同一座亭子又換了角度。', null, 'yuyuan'],
          ['城隍廟街區', '廟裡供奉守護城池的城隍。走出廟門，兩旁的老店和小吃攤連成熱鬧的街市。', null, 'citygod']
        ]],
        ['17:00', '團體晚餐', '約 1 小時', '晚餐後返回上海酒店休息。']
      ],
      [
        ['08:30', '酒店早餐', '約 30 分鐘', '在上海酒店享用早餐。'],
        ['09:30', '南京路步行街', '約 2 小時', '跟導遊來到步行街，10:00 起有約 1 小時 30 分鐘自由活動。自由活動期間不含導遊、交通和門票。', [
          ['南京路步行街', '從櫥窗和招牌往上看，老百貨公司的立柱、窗框和屋簷還保留著早年商業街的模樣。', null, 'nanroad']
        ]],
        ['12:00', '團體午餐', '約 1 小時', '集合用餐，之後前往江邊。'],
        ['13:00', '漫步外灘，乘黃浦江遊船', '全程約 3 小時', '先沿外灘步道看建築群，再搭觀光船遊黃浦江。時間包含岸上步行和乘船。', [
          ['外灘', '黃浦江西岸的老銀行和商行面朝江面。隔江看過去，東方明珠就立在陸家嘴的高樓之間。', 0, 'bund'],
          ['黃浦江遊船', '船沿江灣轉彎時，浦東的幾座高樓會從彼此遮擋到漸漸分開，在江面上能看清兩岸不同的輪廓。']
        ]],
        ['17:00', '團體晚餐', '約 1 小時', '在上海吃晚餐，回酒店準備明早搭高鐵。']
      ],
      [
        ['06:30', '早餐後前往上海虹橋站', '早餐約 30 分鐘', '在酒店用早餐後，帶上行李前往高鐵站。'],
        ['08:55', '高鐵從上海虹橋到西安北', '參考車次 G94 · 08:55–14:34', '搭高鐵二等座前往西安，車上午餐自理。實際車次和時間以確認單及出票資訊為準。'],
        ['16:30', '從永寧門登西安城牆', '約 1 小時', '司機在西安北站接站，搭車進城。下午從南門登上城牆，沿城頭散步。', [
          ['永寧門', '永寧門是西安明城牆的南門。站上城頭，一側是沿城延伸的垛口，向下還能看到環城的護城河。', null, 'xawall']
        ]],
        ['18:00', '回民街晚餐', '約 1 小時', '在回民街一帶和團友用餐，逛逛熱鬧的小巷。', [
          ['回民街', '清真寺周圍的街巷聚集著做麵食、烤肉和小吃的店鋪。走過餅鋪，常能看見師傅當街揉麵打饃。', null, 'muslim']
        ]]
      ],
      [
        ['08:30', '酒店早餐', '約 30 分鐘', '早餐後出發去大慈恩寺。'],
        ['10:00', '大慈恩寺與大雁塔', '約 2 小時', '跟導遊參觀寺院殿堂，在院內拍攝大雁塔。', [
          ['大雁塔', '這座方形磚塔最初為保存玄奘帶回的佛經等而建。站在院中抬頭看，塔身逐層收窄，高出周圍的殿宇。', null, 'goose']
        ]],
        ['12:00', '團體午餐', '約 1 小時', '用過午餐，前往秦始皇帝陵博物院。'],
        ['13:30', '參觀秦始皇兵馬俑', '約 3 小時', '跟導遊參觀俑坑。博物院需提前預約，名額有限。未能預約時改遊漢陽陵。', [
          ['秦始皇帝陵博物院', '站在發掘坑邊，先順著步兵的隊列向遠處看，再換個角度細看前排陶俑身上的甲片。', 1, 'army']
        ]],
        ['17:30', '團體晚餐', '約 1 小時', '晚餐後返回酒店，在西安住第二晚。']
      ],
      [
        ['07:00', '早餐後前往西安北站', '早餐約 1 小時', '在酒店用早餐，接著帶行李前往車站。'],
        ['09:10', '高鐵從西安北到北京西', '參考車次 G366 · 09:10–13:30', '搭高鐵二等座進京。午餐自理，可提前準備簡餐。實際車次和時間以確認單及出票資訊為準。'],
        ['14:30', '天壇公園', '約 2 小時', '司機在北京西站接站，接著前往天壇，參觀祭天建築群和祈年殿。', [
          ['祈年殿', '明清兩代皇帝曾在這裡祈求五穀豐登。圓形大殿立在白石臺基上，三重藍色琉璃瓦屋頂層層向上收攏。', 2, 'heaven']
        ]],
        ['17:30', '團體晚餐', '約 1 小時', '晚餐後入住酒店，接下來在北京連住四晚。']
      ],
      [
        ['08:30', '酒店早餐', '約 30 分鐘', '在酒店用早餐後前往天安門廣場。'],
        ['09:45', '天安門廣場', '約 1 小時 15 分鐘', '在廣場上散步，辨認中軸線兩側的地標。', [
          ['天安門廣場', '在人民英雄紀念碑附近面向北側的天安門城樓，西邊是人民大會堂，東邊是中國國家博物館。', null, 'tiananmen']
        ]],
        ['11:30', '團體午餐', '約 1 小時', '午餐後前往故宮。'],
        ['13:00', '故宮博物院', '約 3 小時', '跟導遊參觀故宮。如未能預約，下午改遊北海公園和景山公園，故宮門票費不退。', [
          ['紫禁城', '明清皇宮沿中軸線排開一道道宮門和殿宇。從外朝走向內廷，可以感受到開闊的典禮庭院漸漸變為較小的起居院落。', 3, 'palace']
        ]],
        ['16:00', '登景山看故宮', '約 1 小時', '從故宮北面登上景山，回望剛剛走過的宮殿。', [
          ['萬春亭', '從山頂萬春亭朝南看，順著層層金色屋脊，可以辨認故宮各座大殿在中軸線上的位置。', null, 'jingshan']
        ]],
        ['17:30', '團體晚餐', '約 1 小時', '晚餐後搭車回酒店。']
      ],
      [
        ['08:00', '早餐後前往八達嶺', '早餐約 30 分鐘', '在酒店用過早餐，搭車出發前往長城。'],
        ['10:00', '八達嶺長城', '約 3 小時', '含往返纜車。上城後有坡道和臺階，可以按自己的體力選擇步行節奏。', [
          ['八達嶺長城', '站在敵樓旁，能看見城牆沿著山脊上下起伏。走到下一段，腳下的坡度和眼前的山勢也會跟著變化。', 4, 'badaling']
        ]],
        ['13:30', '團體午餐', '約 1 小時', '午餐後前往奧林匹克公園。'],
        ['14:30', '外觀鳥巢和水立方', '約 1 小時', '在公園內步行拍照，從外面看兩座奧運場館，不進入場館內部。', [
          ['鳥巢和水立方', '國家體育場外層是交織的鋼構件。對面國家游泳中心的外牆則由一塊塊氣泡狀的膜結構組成。', null, 'olympic']
        ]],
        ['17:30', '團體晚餐', '約 1 小時', '和團友一起吃晚餐，接著回酒店休息。']
      ],
      [
        ['08:30', '酒店早餐', '約 30 分鐘', '吃過早餐，前往頤和園。'],
        ['10:00', '頤和園', '約 2 小時', '在皇家園林裡沿湖散步，走一段長廊，抬頭看萬壽山上的佛香閣。', [
          ['昆明湖與長廊', '長廊沿著萬壽山南麓的湖岸展開。抬頭能看梁上的彩畫，轉身從廊柱之間望出去就是昆明湖。', null, 'summer']
        ]],
        ['12:30', '北京烤鴨午餐', '約 1 小時 30 分鐘', '品嚐果木烤鴨，搭配傳統京味小菜。'],
        ['下午', '北京自由活動', '', '可自行逛逛或回酒店休息，晚餐自理。']
      ],
      [
        ['上午', '酒店早餐與退房', '早餐約 30 分鐘', '在酒店吃早餐，收好行李，和司機核對會合時間。'],
        ['按航班安排', '北京送機', '', '搭車前往北京首都國際機場或北京大興國際機場，結束行程。午餐、晚餐自理。']
      ]
    ],
    services: [
      ['含歡迎晚餐，早餐、午餐自理', '上海四鑽酒店'],
      ['含早、午、晚餐', '上海四鑽酒店'],
      ['含早、午、晚餐', '上海四鑽酒店'],
      ['含早餐、晚餐，午餐自理', '西安四鑽酒店'],
      ['含早、午、晚餐', '西安四鑽酒店'],
      ['含早餐、晚餐，午餐自理', '北京四鑽酒店'],
      ['含早、午、晚餐', '北京四鑽酒店'],
      ['含早、午、晚餐', '北京四鑽酒店'],
      ['含早餐、烤鴨午餐，晚餐自理', '北京四鑽酒店'],
      ['含早餐，午餐、晚餐自理', '']
    ],
    includes: [
      '四鑽酒店共 9 晚，第 2 天起每天的酒店早餐，以及日程列明的午餐、晚餐。',
      '英語導遊、當地用車、上海虹橋或浦東機場接機，以及北京首都或大興機場送機。',
      '上海至西安、西安至北京兩段高鐵二等座車票。',
      '黃浦江遊船、八達嶺長城往返纜車及日程所列參觀景點的首道門票，需預約的景點以預約結果為準。'
    ],
    excludes: [
      '前往上海和離開北京的交通費用，以及指定機場以外的接送。',
      '第 1 天早餐和午餐，第 4、6 天午餐，第 9 天晚餐，第 10 天午餐和晚餐。',
      '自由活動期間的交通、門票和導遊服務，以及奧運場館內部參觀門票。'
    ],
    info: [
      ['哪些機場可以接送？', '上海可在虹橋、浦東機場接機，北京可送往首都、大興機場。請提前核對航班和會合時間。'],
      ['兩趟高鐵的時間固定嗎？', 'G94 和 G366 均為參考車次，兩段都搭乘二等座。實際車次、車站和時刻以確認單及出票資訊為準。'],
      ['兵馬俑未能預約怎麼辦？', '博物院需要提前預約，名額有限。如未能預約或遇特殊情況，改遊漢陽陵，退還成人兵馬俑門票費用。'],
      ['故宮未能預約怎麼辦？', '改由導遊帶領參觀北海公園和景山公園。按本線路的安排，故宮門票費用不退。'],
      ['遊哪一段長城，含纜車嗎？', '第 8 天遊八達嶺長城，包含往返纜車。當天下午的鳥巢和水立方只看外觀。']
    ],
    lodgingText: '上海 3 晚、西安 2 晚、北京 4 晚，均為四鑽酒店。具體酒店依空房情況安排，以確認單為準。',
    mealText: '含酒店早餐 9 次、午餐 6 次、晚餐 8 次，包括抵達上海當晚的本幫菜和第 9 天的北京烤鴨午餐。兩次搭高鐵當天的午餐自理。',
    terms: '每團最多 10 人，無購物安排。日程採用當地時間，所列時刻供參考。最終車次、酒店和預約景點以確認單及出票資訊為準。'
  }
};
