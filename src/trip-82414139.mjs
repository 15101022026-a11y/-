// Day numbers start at 1. Stops use [name, notes, gallery index, optional guide ID].
export const trip = {
  id: '82414139',
  days: 7,
  city: 'beijing-xian',
  keywords: '北京 西安 陕西 陝西 双城 雙城 世界文化遗产 世界文化遺產 世遗 世遺 故宫 故宮 天安门 天安門 什刹海 什剎海 胡同 三轮车 三輪車 慕田峪长城 慕田峪長城 鸟巢 鳥巢 水立方 颐和园 頤和園 天坛 天壇 前门大街 前門大街 烤鸭 烤鴨 高铁 高鐵 G365 回民街 秦始皇 兵马俑 兵馬俑 西安城墙 西安城牆 大慈恩寺 大雁塔 英语导游 英語導遊 小团 小團 Beijing Xi’an Xian Xi an heritage Forbidden City Tiananmen Square Shichahai hutongs rickshaw Mutianyu Great Wall Bird’s Nest Water Cube Summer Palace Peking duck Temple of Heaven Qianmen high-speed train Muslim Street Terracotta Army Terracotta Warriors City Wall Wild Goose Pagoda small group English',
  en: {
    title: 'Beijing & Xi’an Heritage Tour',
    pageTitle: '7-Day Beijing & Xi’an World Heritage Tour | Great Wall, Forbidden City & Terracotta Army',
    duration: '7 days / 6 nights',
    label: 'Beijing · Xi’an · Small group',
    lead: 'Spend four nights in Beijing, with time for the palace courtyards, the hutongs of Shichahai and the Great Wall at Mutianyu. On Day 5, board a high-speed train for Xi’an to see the Terracotta Army and explore the old city walls.',
    teaser: 'Explore two ancient capitals with an English-speaking guide. Climb the Great Wall, try Peking duck and travel by high-speed train to the Terracotta Army.',
    features: ['Up to 9 guests', 'English-speaking guide', '6 nights at four-diamond hotels', 'Second-class high-speed rail to Xi’an'],
    gallery: [
      ['terracotta.jpg', 'Rows of Terracotta Warriors in a burial pit near Xi’an', 'The Terracotta Army'],
      ['forbidden-city.jpg', 'Palace buildings inside Beijing’s Forbidden City', 'The Forbidden City'],
      ['mutianyu.jpg', 'The Great Wall and its watchtowers at Mutianyu', 'Mutianyu Great Wall'],
      ['shichahai.jpg', 'A boat under the willow trees at Shichahai', 'Shichahai'],
      ['temple.jpg', 'The Hall of Prayer for Good Harvests in Beijing', 'Temple of Heaven'],
      ['xian-sunset.jpg', 'Xi’an City Wall at sunset', 'Xi’an City Wall']
    ],
    highlights: [
      [2, 1, 'Palace courtyards and lakeside hutongs', 'Follow the central axis of the Forbidden City, then explore the narrow lanes around Shichahai. Winter departures include a complimentary rickshaw ride.'],
      [3, 2, 'Three hours at Mutianyu', 'Trace the Great Wall along the ridge between watchtowers. Return to Beijing in the afternoon for views of the Bird’s Nest and Water Cube.'],
      [6, 0, 'Look closely at the Terracotta Army', 'Take in the ranks of warriors, then compare their hairstyles, armour and expressions. After lunch, head to the old city wall of Xi’an.']
    ],
    itinerary: [
      ['Arrive in Beijing', 'Meet your driver at the airport or railway station, settle in at your hotel and spend the rest of the day at leisure.'],
      ['Tiananmen Square, Forbidden City and Shichahai', 'View the landmarks around Tiananmen Square, walk through the main palace halls and visit the Imperial Garden. Spend the afternoon in the hutongs of Shichahai.'],
      ['Mutianyu and the Olympic landmarks', 'Spend the morning at the Great Wall. In the afternoon, see the Bird’s Nest and Water Cube from outside.'],
      ['Summer Palace, Temple of Heaven and Qianmen', 'Walk beside Kunming Lake and enjoy a Peking duck lunch. Visit the Temple of Heaven and finish with a stroll along Qianmen Street.'],
      ['High-speed train to Xi’an', 'Travel from Beijing West to Xi’an North. After check-in, enjoy free time or make your own way to Muslim Street.'],
      ['Terracotta Warriors and Xi’an City Wall', 'Visit the Terracotta Army in the morning. After a break for lunch, explore the ancient city wall.'],
      ['Da Ci’en Temple and departure from Xi’an', 'Visit Da Ci’en Temple and view the Giant Wild Goose Pagoda from outside before your airport or railway station transfer.']
    ],
    timeline: [
      [
        ['On arrival', 'Airport or railway station pickup', '', 'Beijing pickup is available 24 hours a day. Confirm your flight or train details ahead of time and meet your driver for the transfer to your hotel.'],
        ['After check-in', 'Free time in Beijing', '', 'Settle in for four nights in the city. Rest or explore the neighbourhood on your own. All meals today are at your own expense.']
      ],
      [
        ['After breakfast', 'Tiananmen Square exterior views', '', 'Start with breakfast at the hotel, then view the landmarks around Tiananmen Square from outside.', [
          ['Tiananmen Square', 'Looking north along Beijing’s central axis, you can see the palace walls and gates beyond the open expanse of the square.', null, 'tiananmen']
        ]],
        ['Morning', 'The Forbidden City from the Meridian Gate', '', 'Follow your guide along the palace axis to the three main halls, the Palace of Heavenly Purity and the Imperial Garden. Reservations use your real name seven days in advance. Bring the original identity document used for the reservation.', [
          ['Meridian Gate and the three main halls', 'Beyond the Meridian Gate, the Halls of Supreme Harmony, Central Harmony and Preserving Harmony follow one another along the axis. Look at the rooflines, terraces and courtyards as you walk.', 1, 'palace'],
          ['Palace of Heavenly Purity and Imperial Garden', 'Beyond the palace in the Inner Court, old trees, small pavilions and rockeries bring the scale down to that of a garden.', null, 'palace']
        ]],
        ['If closed or fully booked', 'Palace exterior and Jingshan Park', '', 'The main admission fee is refunded at CNY 40 per adult in low season or CNY 60 in high season. The guide will explain the palace from outside and take you to Jingshan Park at no extra charge.', [
          ['Jingshan Park', 'The hill north of the Forbidden City offers a view over the palace rooflines and their alignment along the central axis.', null, 'jingshan']
        ]],
        ['Afternoon', 'Lakeside lanes of Shichahai', 'About 1 hour 30 minutes', 'Explore the hutongs around the lakes. A complimentary rickshaw ride is available in winter only. Lunch and dinner today are at your own expense.', [
          ['Shichahai', 'Just off the waterfront, narrow lanes lead past courtyard gates and give a glimpse of everyday life in the old neighbourhood.', 3, 'lake']
        ]]
      ],
      [
        ['After breakfast', 'Walk the Great Wall at Mutianyu', 'About 3 hours', 'Set out after breakfast at your hotel. Walk the battlements, pausing at the watchtowers to follow the wall over the hills. Lunch is at your own expense.', [
          ['Mutianyu Great Wall', 'This section follows a winding mountain ridge. Look back along the route to see how the watchtowers rise and fall with the terrain.', 2, 'mutianyu']
        ]],
        ['Afternoon', 'Bird’s Nest and Water Cube', '', 'Return to the city for exterior views of the Olympic venues. Dinner is at your own expense.', [
          ['Bird’s Nest and Water Cube', 'Compare the interlocking steel of the National Stadium with the bubble-like panels of the National Aquatics Center.', null, 'olympic']
        ]]
      ],
      [
        ['Morning', 'Lakeside walk at the Summer Palace', '', 'After breakfast, visit the Summer Palace to see Kunming Lake, the Marble Boat and the painted Long Corridor.', [
          ['Kunming Lake and the Long Corridor', 'From the lakeshore, look towards the boat-shaped pavilion. Step inside the Long Corridor and look up at the paintings on its beams.', null, 'summer']
        ]],
        ['Lunch', 'Peking duck', '', 'A Peking duck lunch is included. Check your final tour confirmation for the meal arrangements.'],
        ['Afternoon', 'Temple of Heaven', '', 'Explore the Circular Mound Altar, Hall of Prayer for Good Harvests and Echo Wall with your guide.', [
          ['Circular Mound Altar and the prayer hall', 'Compare the open-air stone altar with the timber hall and its three tiers of blue-tiled eaves.', 4, 'heaven'],
          ['Echo Wall', 'A circular wall surrounds the Imperial Vault of Heaven. Follow its curve to see the shape behind its famous acoustics.', null, 'heaven']
        ]],
        ['Later', 'Stroll along Qianmen Street', '', 'Explore the shopfronts along the street. Check your final tour confirmation for dinner arrangements.', [
          ['Qianmen Street', 'The old commercial street runs along Beijing’s central axis. Its signs and shopfronts tell a different story of the city from the imperial buildings to the north.', null, 'qianmen']
        ]]
      ],
      [
        ['Morning', 'High-speed train from Beijing West', '', 'After breakfast, travel in second class from Beijing West to Xi’an North. The example service, G365, leaves at 09:55 and arrives at 14:05. Check the issued ticket for your actual train and times.'],
        ['On arrival', 'Check in and explore at leisure', '', 'Settle in at your Xi’an hotel for two nights. The rest of the day is free. Check your final tour confirmation for meals.'],
        ['Free time idea', 'Explore Muslim Street on your own', '', 'If you like, make your own way to Muslim Street and pick out snacks at your own expense.', [
          ['Muslim Street', 'Food stalls and small restaurants line the main street and the lanes leading off it. Walk around before deciding what you’d like to try.', null, 'muslim']
        ]]
      ],
      [
        ['After breakfast', 'Visit the Terracotta Army', '', 'After breakfast at the hotel, join your guide to see the pits and study the figures up close.', [
          ['Terracotta Warriors', 'Start with the formation of the army, then compare the figures’ hairstyles, armour and posture. Small differences stand out within the orderly ranks.', 0, 'army']
        ]],
        ['Lunch', 'Break for lunch', '', 'The schedule allows time for lunch after the visit. Check the final tour confirmation to see whether the meal is included.'],
        ['Afternoon', 'Xi’an City Wall', '', 'Visit the city wall after lunch and look out over the old city. Check your confirmation for dinner arrangements.', [
          ['Xi’an City Wall', 'The line of the fortifications marks out the historic centre. Look towards the gates to see how the streets inside connect with roads beyond the wall.', null, 'xawall']
        ]]
      ],
      [
        ['After breakfast', 'Da Ci’en Temple and Giant Wild Goose Pagoda', 'About 2 hours', 'Visit Da Ci’en Temple and see the Giant Wild Goose Pagoda from outside. The visit does not include climbing the pagoda.', [
          ['Da Ci’en Temple and the pagoda', 'The square tower narrows with each tier. As you walk through the courtyards, notice how the pagoda rises above the temple roofs.', null, 'goose']
        ]],
        ['After the visit', 'Departure transfer in Xi’an', '', 'Travel to the airport or railway station in Xi’an for your onward journey.']
      ]
    ],
    services: [
      ['All meals at your own expense', 'Four-diamond hotel in Beijing'],
      ['Hotel breakfast included. Lunch and dinner at your own expense.', 'Four-diamond hotel in Beijing'],
      ['Hotel breakfast included. Lunch and dinner at your own expense.', 'Four-diamond hotel in Beijing'],
      ['Hotel breakfast and Peking duck lunch included. Check your confirmation for dinner.', 'Four-diamond hotel in Beijing'],
      ['Hotel breakfast included. Check your confirmation for other meals. Purchases on Muslim Street are at your own expense.', 'Four-diamond hotel in Xi’an'],
      ['Hotel breakfast included. Check your confirmation for lunch and dinner.', 'Four-diamond hotel in Xi’an'],
      ['Hotel breakfast included. See your confirmation for other meals.', '']
    ],
    includes: [
      'English-speaking guide, four nights in Beijing and two in Xi’an at four-diamond hotels, with breakfast on Days 2 to 7.',
      '24-hour airport or railway station pickup in Beijing and a departure transfer in Xi’an.',
      'Second-class high-speed train from Beijing West to Xi’an North, subject to the issued ticket.',
      'Peking duck lunch on Day 4 and a complimentary Shichahai rickshaw ride on winter departures only.'
    ],
    excludes: [
      'All meals on Day 1 and lunch and dinner on Days 2 and 3.',
      'Personal spending on Muslim Street and meals outside the inclusions on your final tour confirmation.'
    ],
    info: [
      ['What if the Forbidden City is closed or fully booked?', 'Reservations use your real name seven days in advance. If the palace is closed or fully booked, the adult ticket refund is CNY 40 in low season or CNY 60 in high season. Your guide will explain the palace from outside, then take you to Jingshan Park at no extra charge.'],
      ['Is the rickshaw ride available all year?', 'The complimentary rickshaw ride is a winter extra. The Shichahai hutong visit runs in other seasons too.'],
      ['Will I be on train G365?', 'G365 is a sample service from Beijing West at 09:55 to Xi’an North at 14:05. Use the train number and times on your issued ticket.'],
      ['Are lunch and dinner in Xi’an included?', 'Day 6 has a lunch break after the Terracotta Army. Check the final tour confirmation for meal inclusions in Xi’an and dinner on Day 4. Purchases on Muslim Street are at your own expense.']
    ],
    lodgingText: 'Four nights at Landmark Towers Hotel Beijing, Beijing Guangxi Hotel, Metropark Lido Hotel Beijing or a comparable four-diamond hotel. Two nights in a four-diamond hotel in Xi’an, as listed in the final tour confirmation.',
    mealText: 'Six hotel breakfasts and Peking duck lunch on Day 4 are included. Pay for your own meals on Day 1 and lunch and dinner on Days 2 and 3. See the final tour confirmation for meal arrangements on Day 4 and in Xi’an.',
    terms: 'Up to 9 guests. Palace entry requires a confirmed reservation in your name. Check the issued train ticket for travel times and the final tour confirmation for hotels and meals.'
  },
  zh: {
    title: '北京与西安 · 双城世遗之旅',
    pageTitle: '北京与西安世界文化遗产 7 天 6 晚小团游｜故宫、慕田峪长城与兵马俑',
    duration: '7 天 6 晚',
    label: '北京 · 西安 · 精品小团',
    lead: '在北京住四晚，从故宫中轴线走到什刹海胡同，登慕田峪长城，再逛颐和园和天坛。第五天乘高铁去西安，近看秦代陶俑，沿古城墙看城里城外。',
    teaser: '跟英语导游走访两座古都，登慕田峪长城、尝北京烤鸭，坐高铁去西安看兵马俑。',
    features: ['每团最多 9 人', '英语导游', '全程四钻酒店，共 6 晚', '北京至西安高铁二等座'],
    gallery: [
      ['terracotta.jpg', '西安兵马俑坑内列队的陶俑', '秦始皇兵马俑'],
      ['forbidden-city.jpg', '北京故宫的宫殿建筑', '故宫博物院'],
      ['mutianyu.jpg', '慕田峪长城和山间敌楼', '慕田峪长城'],
      ['shichahai.jpg', '什刹海岸边的垂柳和小船', '什刹海'],
      ['temple.jpg', '北京天坛祈年殿', '天坛'],
      ['xian-sunset.jpg', '暮色中的西安城墙与角楼', '西安城墙']
    ],
    highlights: [
      [2, 1, '从故宫走到胡同', '先沿中轴线看宫殿和御花园，再到什刹海湖畔逛胡同。冬季限定赠送三轮车体验。'],
      [3, 2, '在慕田峪登长城', '在长城留出约 3 小时，沿城墙看山势和敌楼。下午回城，看看鸟巢与水立方。'],
      [6, 0, '在俑坑边细看秦军', '先看陶俑组成的队列，再留意不同的发髻、铠甲和神情。午餐后，去西安城墙看看古城格局。']
    ],
    itinerary: [
      ['抵达北京', '在机场或火车站与接送人员会合，入住市区酒店。当天自由活动。'],
      ['天安门、故宫与什刹海', '看过天安门广场周边地标，前往故宫，沿中轴线看三大殿、乾清宫和御花园。下午逛什刹海胡同。'],
      ['慕田峪长城与奥运地标', '上午游览慕田峪长城，下午回到北京城区，从外面看鸟巢和水立方。'],
      ['颐和园、天坛与前门大街', '沿昆明湖看石舫和彩绘长廊，午餐吃北京烤鸭。下午到天坛看圜丘、祈年殿和回音壁，再去前门大街。'],
      ['乘高铁从北京到西安', '从北京西站乘高铁到西安北站。入住酒店后自由活动，可自行到回民街逛吃。'],
      ['兵马俑与西安城墙', '上午近看兵马俑的阵列和细节，午餐后游览西安城墙。'],
      ['大慈恩寺与西安送行', '游览大慈恩寺，从外面看大雁塔。之后送往西安的火车站或机场。']
    ],
    timeline: [
      [
        ['抵达时', '北京接机或接站', '', '提供 24 小时机场或火车站接送服务。请提前确认航班或车次，抵达后前往酒店。'],
        ['入住后', '自由活动', '', '接下来在北京住四晚。可以先休息，或在酒店周围走走，今天的三餐自理。']
      ],
      [
        ['早餐后', '天安门广场周边外观', '', '酒店早餐后前往天安门广场一带，从外部看广场周边地标。', [
          ['天安门广场', '沿着北京中轴线向北看，开阔的广场与前方层层展开的城门、宫墙形成对照。', null, 'tiananmen']
        ]],
        ['上午', '从午门走进故宫', '', '跟随导游沿中轴线参观三大殿、乾清宫和御花园。故宫提前 7 天实名预约，请携带预订所用证件原件。', [
          ['午门与三大殿', '从午门进入，太和殿、中和殿、保和殿依次排开。沿途留意大殿的屋脊、台基和院落布局。', 1, 'palace'],
          ['乾清宫与御花园', '走过内廷的乾清宫，再到御花园里看古树、叠石和亭台，感受宫中园林的尺度。', null, 'palace']
        ]],
        ['如遇约满或闭馆', '故宫外围讲解与景山公园', '', '若故宫约满或闭馆，退还故宫大门票，成人淡季 40 元、旺季 60 元。导游安排外围讲解，并赠送景山公园游览。', [
          ['景山公园', '景山在故宫北侧，从高处可以看到宫殿屋顶沿中轴线铺展开来。', null, 'jingshan']
        ]],
        ['下午', '什刹海湖畔与胡同', '约 1 小时 30 分钟', '在湖边和胡同之间穿行。冬季限定赠送三轮车体验，其他季节不含此项。当天午晚餐自理。', [
          ['什刹海', '临水的街巷转进胡同，沿途能看到院门和老街坊的日常生活。', 3, 'lake']
        ]]
      ],
      [
        ['早餐后', '登慕田峪长城', '约 3 小时', '在酒店吃过早餐后出发。沿城墙走一段，在敌楼间停下来看看长城如何顺山势延伸。午餐自理。', [
          ['慕田峪长城', '这一段长城沿山脊蜿蜒。回望来路，城墙与敌楼的高低变化格外清楚。', 2, 'mutianyu']
        ]],
        ['下午', '鸟巢与水立方外观', '', '回到市区，从外部欣赏两座奥运场馆，晚餐自理。', [
          ['鸟巢与水立方', '国家体育场的钢结构纵横交错，国家游泳中心外墙则像一片片气泡，两座建筑的轮廓各有特点。', null, 'olympic']
        ]]
      ],
      [
        ['上午', '颐和园湖边散步', '', '酒店早餐后前往颐和园。沿昆明湖看石舫，走进长廊看梁上的彩画。', [
          ['昆明湖、石舫与长廊', '湖岸的石舫看上去像停泊在水边的大船。走入长廊，抬头看彩画，转身又能从廊柱之间望见昆明湖。', null, 'summer']
        ]],
        ['午餐', '品尝北京烤鸭', '', '行程包含北京烤鸭午餐，具体用餐安排以出团确认单为准。'],
        ['下午', '天坛的圜丘、祈年殿和回音壁', '', '跟导游看天坛的祭祀建筑，从露天的圜丘到层层蓝瓦覆盖的祈年殿，再看回音壁。', [
          ['圜丘与祈年殿', '圆形石坛与圆顶木构大殿形态不同，走近祈年殿时可以仔细看它的三重屋檐。', 4, 'heaven'],
          ['回音壁', '皇穹宇外围的圆形围墙以传声现象闻名。沿着墙边走一段，看看墙面的弧度。', null, 'heaven']
        ]],
        ['随后', '漫步前门大街', '', '在前门大街看看街边店铺和建筑。晚餐安排请核对出团确认单。', [
          ['前门大街', '这条老商业街在北京中轴线上，沿街铺面与招牌串起了前门一带的市井风貌。', null, 'qianmen']
        ]]
      ],
      [
        ['上午', '北京西站乘高铁', '', '酒店早餐后前往北京西站，乘高铁二等座赴西安。参考车次 G365，09:55 从北京西站出发，14:05 抵达西安北站。实际车次和时间以出票为准。'],
        ['抵达后', '入住西安酒店，自由活动', '', '在西安住两晚。安顿好后自由活动，正餐安排以出团确认单为准。'],
        ['自由活动建议', '自行逛回民街', '', '有兴趣可自行前往回民街，挑选想尝的小吃，消费自理。', [
          ['回民街', '主街和附近小巷里分布着许多小吃店。可以边走边看，按自己的口味决定吃什么。', null, 'muslim']
        ]]
      ],
      [
        ['早餐后', '参观秦始皇兵马俑', '', '酒店早餐后出发，跟导游看俑坑里的队列，近看陶俑的服饰和神态。', [
          ['秦始皇兵马俑', '从坑边先看军阵全貌，再比较不同陶俑的发式、衣甲和姿态，细节藏在一排排看似整齐的队伍里。', 0, 'army']
        ]],
        ['午餐', '午间用餐', '', '兵马俑参观结束后安排午餐时段，餐费是否包含以出团确认单为准。'],
        ['下午', '游览西安城墙', '', '午餐后前往西安城墙，看古城的城门和街道。晚餐安排以出团确认单为准。', [
          ['西安城墙', '城墙勾勒出古城的边界。顺着城墙望向远处，可以对照城内街巷与城外道路的走向。', null, 'xawall']
        ]]
      ],
      [
        ['早餐后', '大慈恩寺与大雁塔外观', '约 2 小时', '酒店早餐后游览大慈恩寺，外观大雁塔，行程不安排登塔。', [
          ['大慈恩寺与大雁塔', '在寺院里抬头看大雁塔，方形塔身逐层收窄。沿着院落走动，塔与周围殿宇的相对位置也随之变化。', null, 'goose']
        ]],
        ['游览后', '西安送站或送机', '', '按返程安排送往西安的火车站或机场，结束七天行程。']
      ]
    ],
    services: [
      ['三餐自理', '北京四钻酒店'],
      ['含酒店早餐，午晚餐自理', '北京四钻酒店'],
      ['含酒店早餐，午晚餐自理', '北京四钻酒店'],
      ['含酒店早餐及烤鸭午餐，晚餐以出团确认单为准', '北京四钻酒店'],
      ['含酒店早餐，正餐以出团确认单为准，回民街消费自理', '西安四钻酒店'],
      ['含酒店早餐，午晚餐以出团确认单为准', '西安四钻酒店'],
      ['含酒店早餐，其余餐食以出团确认单为准', '']
    ],
    includes: [
      '英语导游，北京 4 晚及西安 2 晚四钻酒店，含第 2 至 7 天酒店早餐。',
      '北京 24 小时接机或接站，西安送站或送机。',
      '北京西至西安北高铁二等座，实际车次以出票为准。',
      '第 4 天北京烤鸭午餐。冬季限定赠送什刹海胡同三轮车体验。'
    ],
    excludes: [
      '抵达当天三餐及第 2、3 天午餐和晚餐。',
      '回民街自由活动时的个人消费，以及出团确认单未列为包含的其他餐食。'
    ],
    info: [
      ['故宫约满或闭馆怎么办？', '故宫提前 7 天实名预约。若约满或闭馆，退大门票，成人淡季 40 元、旺季 60 元。导游在外围讲解，并赠送景山公园游览。'],
      ['每个季节都有三轮车体验吗？', '只有冬季赠送什刹海胡同三轮车体验，其余季节安排什刹海胡同游览。'],
      ['北京去西安一定乘坐 G365 吗？', 'G365 是参考车次，参考时刻为北京西 09:55 出发、西安北 14:05 抵达。实际车次及时间以出票为准。'],
      ['西安段的午餐和晚餐包含吗？', '第 6 天游览兵马俑后留有午餐时间。西安段正餐及第 4 天晚餐是否包含，请以出团确认单为准。回民街消费自理。']
    ],
    lodgingText: '北京 4 晚安排北京亮马河饭店、北京广西大厦、北京丽都维景酒店或同级四钻酒店。西安住 2 晚四钻酒店，具体以出团确认单为准。',
    mealText: '含 6 次酒店早餐和第 4 天烤鸭午餐。第 1 天三餐以及第 2、3 天午晚餐自理。第 4 天及西安段正餐安排以出团确认单为准。',
    terms: '每团最多 9 人。故宫以实名预约为准，高铁班次以出票为准，酒店和餐饮细节请核对出团确认单。'
  },
  hant: {
    title: '北京與西安 · 雙城世遺之旅',
    pageTitle: '北京與西安世界文化遺產 7 天 6 晚小團之旅｜故宮、慕田峪長城與兵馬俑',
    duration: '7 天 6 晚',
    label: '北京 · 西安 · 精品小團',
    lead: '在北京住四晚，從故宮中軸線走到什剎海胡同，登慕田峪長城，再逛頤和園和天壇。第五天搭高鐵去西安，近看秦代陶俑，沿古城牆看城裡城外。',
    teaser: '跟英語導遊走訪兩座古都，登慕田峪長城、嘗北京烤鴨，坐高鐵去西安看兵馬俑。',
    features: ['每團最多 9 人', '英語導遊', '全程四鑽酒店，共 6 晚', '北京至西安高鐵二等座'],
    gallery: [
      ['terracotta.jpg', '西安兵馬俑坑內列隊的陶俑', '秦始皇兵馬俑'],
      ['forbidden-city.jpg', '北京故宮的宮殿建築', '故宮博物院'],
      ['mutianyu.jpg', '慕田峪長城和山間敵樓', '慕田峪長城'],
      ['shichahai.jpg', '什剎海岸邊的垂柳和小船', '什剎海'],
      ['temple.jpg', '北京天壇祈年殿', '天壇'],
      ['xian-sunset.jpg', '暮色中的西安城牆與角樓', '西安城牆']
    ],
    highlights: [
      [2, 1, '從故宮走到胡同', '先沿中軸線看宮殿和御花園，再到什剎海湖畔逛胡同。冬季限定贈送三輪車體驗。'],
      [3, 2, '在慕田峪登長城', '在長城留出約 3 小時，沿城牆看山勢和敵樓。下午回城，看看鳥巢與水立方。'],
      [6, 0, '在俑坑邊細看秦軍', '先看陶俑組成的隊列，再留意不同的髮髻、鎧甲和神情。午餐後，去西安城牆看看古城格局。']
    ],
    itinerary: [
      ['抵達北京', '在機場或火車站與接送人員會合，入住市區酒店。當天自由活動。'],
      ['天安門、故宮與什剎海', '看過天安門廣場周邊地標，前往故宮，沿中軸線看三大殿、乾清宮和御花園。下午逛什剎海胡同。'],
      ['慕田峪長城與奧運地標', '上午遊覽慕田峪長城，下午回到北京城區，從外面看鳥巢和水立方。'],
      ['頤和園、天壇與前門大街', '沿昆明湖看石舫和彩繪長廊，午餐吃北京烤鴨。下午到天壇看圜丘、祈年殿和回音壁，再去前門大街。'],
      ['搭高鐵從北京到西安', '從北京西站搭高鐵到西安北站。入住酒店後自由活動，可自行到回民街品嚐小吃。'],
      ['兵馬俑與西安城牆', '上午近看兵馬俑的陣列和細節，午餐後遊覽西安城牆。'],
      ['大慈恩寺與西安送行', '遊覽大慈恩寺，從外面看大雁塔。之後送往西安的火車站或機場。']
    ],
    timeline: [
      [
        ['抵達時', '北京接機或接站', '', '提供 24 小時機場或火車站接送服務。請提前確認航班或車次，抵達後前往酒店。'],
        ['入住後', '自由活動', '', '接下來在北京住四晚。可以先休息，或在酒店周圍走走，今天的三餐自理。']
      ],
      [
        ['早餐後', '天安門廣場周邊外觀', '', '酒店早餐後前往天安門廣場一帶，從外部看廣場周邊地標。', [
          ['天安門廣場', '沿著北京中軸線向北看，開闊的廣場與前方層層展開的城門、宮牆形成對照。', null, 'tiananmen']
        ]],
        ['上午', '從午門走進故宮', '', '跟隨導遊沿中軸線參觀三大殿、乾清宮和御花園。故宮提前 7 天實名預約，請攜帶預訂所用證件正本。', [
          ['午門與三大殿', '從午門進入，太和殿、中和殿、保和殿依次排開。沿途留意大殿的屋脊、臺基和院落佈局。', 1, 'palace'],
          ['乾清宮與御花園', '走過內廷的乾清宮，再到御花園裡看古樹、疊石和亭臺，感受宮中園林的尺度。', null, 'palace']
        ]],
        ['如遇約滿或閉館', '故宮外圍講解與景山公園', '', '若故宮約滿或閉館，退還故宮大門票，成人淡季 40 元、旺季 60 元。導遊安排外圍講解，並贈送景山公園遊覽。', [
          ['景山公園', '景山在故宮北側，從高處可以看到宮殿屋頂沿中軸線鋪展開來。', null, 'jingshan']
        ]],
        ['下午', '什剎海湖畔與胡同', '約 1 小時 30 分鐘', '在湖邊和胡同之間穿行。冬季限定贈送三輪車體驗，其他季節不含此項。當天午晚餐自理。', [
          ['什剎海', '臨水的街巷轉進胡同，沿途能看到院門和老街坊的日常生活。', 3, 'lake']
        ]]
      ],
      [
        ['早餐後', '登慕田峪長城', '約 3 小時', '在酒店吃過早餐後出發。沿城牆走一段，在敵樓間停下來看看長城如何順山勢延伸。午餐自理。', [
          ['慕田峪長城', '這一段長城沿山脊蜿蜒。回望來路，城牆與敵樓的高低變化格外清楚。', 2, 'mutianyu']
        ]],
        ['下午', '鳥巢與水立方外觀', '', '回到市區，從外部欣賞兩座奧運場館，晚餐自理。', [
          ['鳥巢與水立方', '國家體育場的鋼結構縱橫交錯，國家游泳中心外牆則像一片片氣泡，兩座建築的輪廓各有特點。', null, 'olympic']
        ]]
      ],
      [
        ['上午', '頤和園湖邊散步', '', '酒店早餐後前往頤和園。沿昆明湖看石舫，走進長廊看梁上的彩畫。', [
          ['昆明湖、石舫與長廊', '湖岸的石舫看上去像停泊在水邊的大船。走入長廊，抬頭看彩畫，轉身又能從廊柱之間望見昆明湖。', null, 'summer']
        ]],
        ['午餐', '品嘗北京烤鴨', '', '行程包含北京烤鴨午餐，具體用餐安排以出團確認單為準。'],
        ['下午', '天壇的圜丘、祈年殿和回音壁', '', '跟導遊看天壇的祭祀建築，從露天的圜丘到層層藍瓦覆蓋的祈年殿，再看回音壁。', [
          ['圜丘與祈年殿', '圓形石壇與圓頂木構大殿形態不同，走近祈年殿時可以仔細看它的三重屋簷。', 4, 'heaven'],
          ['回音壁', '皇穹宇外圍的圓形圍牆以傳聲現象聞名。沿著牆邊走一段，看看牆面的弧度。', null, 'heaven']
        ]],
        ['隨後', '漫步前門大街', '', '在前門大街看看街邊店鋪和建築。晚餐安排請核對出團確認單。', [
          ['前門大街', '這條老商業街在北京中軸線上，沿街鋪面與招牌串起了前門一帶的市井風貌。', null, 'qianmen']
        ]]
      ],
      [
        ['上午', '北京西站搭高鐵', '', '酒店早餐後前往北京西站，搭高鐵二等座赴西安。參考車次 G365，09:55 從北京西站出發，14:05 抵達西安北站。實際車次和時間以車票為準。'],
        ['抵達後', '入住西安酒店，自由活動', '', '在西安住兩晚。安頓好後自由活動，正餐安排以出團確認單為準。'],
        ['自由活動建議', '自行逛回民街', '', '有興趣可自行前往回民街，挑選想嘗的小吃，消費自理。', [
          ['回民街', '主街和附近小巷裡分布著許多小吃店。可以邊走邊看，按自己的口味決定吃什麼。', null, 'muslim']
        ]]
      ],
      [
        ['早餐後', '參觀秦始皇兵馬俑', '', '酒店早餐後出發，跟導遊看俑坑裡的隊列，近看陶俑的服飾和神態。', [
          ['秦始皇兵馬俑', '從坑邊先看軍陣全貌，再比較不同陶俑的髮式、衣甲和姿態，細節藏在一排排看似整齊的隊伍裡。', 0, 'army']
        ]],
        ['午餐', '午間用餐', '', '兵馬俑參觀結束後安排午餐時段，餐費是否包含以出團確認單為準。'],
        ['下午', '遊覽西安城牆', '', '午餐後前往西安城牆，看古城的城門和街道。晚餐安排以出團確認單為準。', [
          ['西安城牆', '城牆勾勒出古城的邊界。順著城牆望向遠處，可以對照城內街巷與城外道路的走向。', null, 'xawall']
        ]]
      ],
      [
        ['早餐後', '大慈恩寺與大雁塔外觀', '約 2 小時', '酒店早餐後遊覽大慈恩寺，外觀大雁塔，行程不安排登塔。', [
          ['大慈恩寺與大雁塔', '在寺院裡抬頭看大雁塔，方形塔身逐層收窄。沿著院落走動，塔與周圍殿宇的相對位置也隨之變化。', null, 'goose']
        ]],
        ['遊覽後', '西安送站或送機', '', '按返程安排送往西安的火車站或機場，結束七天行程。']
      ]
    ],
    services: [
      ['三餐自理', '北京四鑽酒店'],
      ['含酒店早餐，午晚餐自理', '北京四鑽酒店'],
      ['含酒店早餐，午晚餐自理', '北京四鑽酒店'],
      ['含酒店早餐及烤鴨午餐，晚餐以出團確認單為準', '北京四鑽酒店'],
      ['含酒店早餐，正餐以出團確認單為準，回民街消費自理', '西安四鑽酒店'],
      ['含酒店早餐，午晚餐以出團確認單為準', '西安四鑽酒店'],
      ['含酒店早餐，其餘餐食以出團確認單為準', '']
    ],
    includes: [
      '英語導遊，北京 4 晚及西安 2 晚四鑽酒店，含第 2 至 7 天酒店早餐。',
      '北京 24 小時接機或接站，西安送站或送機。',
      '北京西至西安北高鐵二等座，實際車次以車票為準。',
      '第 4 天北京烤鴨午餐。冬季限定贈送什剎海胡同三輪車體驗。'
    ],
    excludes: [
      '抵達當天三餐及第 2、3 天午餐和晚餐。',
      '回民街自由活動時的個人消費，以及出團確認單未列為包含的其他餐食。'
    ],
    info: [
      ['故宮約滿或閉館怎麼辦？', '故宮提前 7 天實名預約。若約滿或閉館，退大門票，成人淡季 40 元、旺季 60 元。導遊在外圍講解，並贈送景山公園遊覽。'],
      ['每個季節都有三輪車體驗嗎？', '只有冬季贈送什剎海胡同三輪車體驗，其餘季節安排什剎海胡同遊覽。'],
      ['北京去西安一定乘坐 G365 嗎？', 'G365 是參考車次，參考時刻為北京西 09:55 出發、西安北 14:05 抵達。實際車次與時間以車票為準。'],
      ['西安段的午餐和晚餐包含嗎？', '第 6 天遊覽兵馬俑後留有午餐時間。西安段正餐及第 4 天晚餐是否包含，請以出團確認單為準。回民街消費自理。']
    ],
    lodgingText: '北京 4 晚安排北京亮馬河飯店、北京廣西大廈、北京麗都維景酒店或同級四鑽酒店。西安住 2 晚四鑽酒店，具體以出團確認單為準。',
    mealText: '含 6 次酒店早餐和第 4 天烤鴨午餐。第 1 天三餐以及第 2、3 天午晚餐自理。第 4 天及西安段正餐安排以出團確認單為準。',
    terms: '每團最多 9 人。故宮以實名預約為準，高鐵班次以車票為準，酒店和餐飲細節請核對出團確認單。'
  }
};
