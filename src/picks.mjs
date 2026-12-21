// A dated editorial selection. Each suggestion points to an existing sample journey.
export const picksYear = 2026;

export const picksCopy = {
  en: {
    nav: 'Travel picks',
    edition: year => year + ' Collection',
    title: 'China, <em>handpicked</em>',
    intro: 'Explore three local favourites in each collection and find a trip that takes you there.',
    close: 'Close recommendations',
    route: (cities, days) => cities + ' · ' + days + '-day itinerary'
  },
  zh: {
    nav: '旅行之选',
    edition: year => year + ' 年度精选',
    title: '领航<em>旅行之选</em>',
    intro: '从老城漫步到广式早茶，每个主题精选三个去处，点开即可查看对应行程。',
    close: '关闭推荐',
    route: (cities, days) => cities + ' · ' + days + ' 天行程'
  },
  hant: {
    nav: '旅行之選',
    edition: year => year + ' 年度精選',
    title: '領航<em>旅行之選</em>',
    intro: '從老城漫步到廣式早茶，每個主題精選三個去處，點開即可查看對應行程。',
    close: '關閉推薦',
    route: (cities, days) => cities + ' · ' + days + ' 天行程'
  }
};

const beijing = 'beijing-4-days';
const capitals = 'beijing-xian-7-days';
const classic = 'beijing-xian-shanghai-9-days';
const jiangnan = 'shanghai-suzhou-hangzhou-5-days';
const southwest = 'chengdu-chongqing-6-days';
const south = 'guangzhou-shenzhen-4-days';

export const picks = [
  {
    id: 'destinations', image: 'palace-roofs', width: 2048, height: 1367,
    en: 'Destinations', zh: '目的地', hant: '目的地',
    items: [
      {
        route: beijing,
        en: ['Beijing', 'See the palace roofs from Jingshan after a morning in the Forbidden City. Save the next day for the Great Wall.'],
        zh: ['北京', '上午逛故宫，下午登景山看连绵的金色屋顶。第二天留给慕田峪长城。'], hant: ['北京', '上午逛故宮，下午登景山看連綿的金色屋頂。第二天留給慕田峪長城。']
      },
      {
        route: capitals,
        en: ['Xi’an', 'Give the Terracotta Army a day of its own. The next morning, walk the old city walls before heading into the lanes below.'],
        zh: ['西安', '留一天看兵马俑和博物馆。次日沿古城墙走一段，再到城墙下的小巷里逛逛。'], hant: ['西安', '留一天看兵馬俑和博物館。次日沿古城牆走一段，再到城牆下的小巷裡逛逛。']
      },
      {
        route: classic,
        en: ['Shanghai', 'Start in the lanes around Yu Garden and reach the Bund as the towers across the river light up.'],
        zh: ['上海', '从豫园一带的老街出发，傍晚走到外滩，看黄浦江对岸的高楼次第亮灯。'], hant: ['上海', '從豫園一帶的老街出發，傍晚走到外灘，看黃浦江對岸的高樓次第亮燈。']
      }
    ]
  },
  {
    id: 'nature', image: 'pick-west-lake', width: 1400, height: 788,
    en: 'Nature', zh: '自然风光', hant: '自然風光',
    items: [
      {
        route: jiangnan,
        en: ['West Lake, Hangzhou', 'Walk a stretch of the Su Causeway, then pause for tea by the water before your train back to Shanghai.'],
        zh: ['杭州 · 西湖', '沿苏堤走一段，在湖边坐下来喝杯茶，傍晚再乘高铁回上海。'], hant: ['杭州 · 西湖', '沿蘇堤走一段，在湖邊坐下來喝杯茶，傍晚再乘高鐵回上海。']
      },
      {
        route: beijing,
        en: ['Mutianyu, Beijing', 'Take the cable car up for a view of the Great Wall winding over the wooded ridges. Choose a short walk between watchtowers.'],
        zh: ['北京 · 慕田峪', '坐缆车上山，俯瞰长城在林间蜿蜒。挑两座相邻的敌楼，慢慢走过这段山脊。'], hant: ['北京 · 慕田峪', '坐纜車上山，俯瞰長城在林間蜿蜒。挑兩座相鄰的敵樓，慢慢走過這段山脊。']
      },
      {
        route: south,
        en: ['Shenzhen Bay', 'Bring binoculars for a waterside walk. Leave time to look for birds along the shore as the tide changes.'],
        zh: ['深圳 · 深圳湾', '沿海边散步，带上望远镜，在潮水涨落间找一找滩涂上的水鸟。'], hant: ['深圳 · 深圳灣', '沿海邊散步，帶上望遠鏡，在潮水漲落間找一找灘塗上的水鳥。']
      }
    ]
  },
  {
    id: 'stays', image: 'shantang', width: 1200, height: 720,
    en: 'Where to stay', zh: '住在哪里', hant: '住在哪裡',
    items: [
      {
        route: jiangnan,
        en: ['Shantang Street, Suzhou', 'For a quieter look at the canals after dark, swap one night in Shanghai for a stay near the stone bridges of Shantang Street.'],
        zh: ['苏州 · 山塘街', '想看水巷夜色，可以把上海的其中一晚改住山塘街附近，晚饭后沿河散步。'], hant: ['蘇州 · 山塘街', '想看水巷夜色，可以把上海的其中一晚改住山塘街附近，晚飯後沿河散步。']
      },
      {
        route: beijing,
        en: ['Shichahai, Beijing', 'Stay on a side street a little way back from the lake for morning walks through the hutongs.'],
        zh: ['北京 · 什刹海', '喜欢清晨的老北京，可以住在离湖畔稍远的胡同里，早起步行去吃早点。'], hant: ['北京 · 什剎海', '喜歡清晨的老北京，可以住在離湖畔稍遠的胡同裡，早起步行去吃早點。']
      },
      {
        route: southwest,
        en: ['Jiefangbei, Chongqing', 'Choose a base near the metro for evenings around Hongyadong. Check which station exit leads to your hotel on this hilly stretch.'],
        zh: ['重庆 · 解放碑', '想晚上去洪崖洞看灯，可以住在地铁站附近。山城坡多，订房前先问清楚哪个出口更顺路。'], hant: ['重慶 · 解放碑', '想晚上去洪崖洞看燈，可以住在地鐵站附近。山城坡多，訂房前先問清楚哪個出口更順路。']
      }
    ]
  },
  {
    id: 'experiences', image: 'hongyadong', width: 1200, height: 888,
    en: 'Things to do', zh: '特色体验', hant: '特色體驗',
    items: [
      {
        route: southwest,
        en: ['Hongyadong after dark', 'Head to the opposite bank of the Jialing River at dusk to see Chongqing’s hillside buildings light up, floor by floor.'],
        zh: ['重庆 · 洪崖洞夜景', '日落前到嘉陵江对岸，隔江看依山而建的吊脚楼亮起一层层灯火。'], hant: ['重慶 · 洪崖洞夜景', '日落前到嘉陵江對岸，隔江看依山而建的吊腳樓亮起一層層燈火。']
      },
      {
        route: jiangnan,
        en: ['A garden walk in Suzhou', 'At the Humble Administrator’s Garden, look through the patterned windows to see how each opening frames a different view.'],
        zh: ['苏州 · 园林漫步', '在拙政园沿回廊慢走，透过一扇扇形状各异的漏窗，看看窗外怎样换了一幅景。'], hant: ['蘇州 · 園林漫步', '在拙政園沿回廊慢走，透過一扇扇形狀各異的漏窗，看看窗外怎樣換了一幅景。']
      },
      {
        route: southwest,
        en: ['Panda morning in Chengdu', 'Visit the panda base in the morning, then slow down with a pot of tea near the Kuanzhai Alleys.'],
        zh: ['成都 · 看熊猫，坐茶馆', '上午去熊猫基地，下午到宽窄巷子附近挑一家茶馆，坐下来慢慢喝茶。'], hant: ['成都 · 看熊貓，坐茶館', '上午去熊貓基地，下午到寬窄巷子附近挑一家茶館，坐下來慢慢喝茶。']
      }
    ]
  },
  {
    id: 'food', image: 'dim-sum', width: 1280, height: 859,
    en: 'Food & drink', zh: '当地美食', hant: '當地美食',
    items: [
      {
        route: south,
        en: ['Dim sum in Guangzhou', 'Order a basket of shrimp dumplings and a plate of silky rice rolls. Add a pot of tea and let breakfast run into lunch.'],
        zh: ['广州 · 广式早茶', '点一笼虾饺、一碟肠粉，再泡一壶茶。早茶慢慢吃，给一家人留足聊天的时间。'], hant: ['廣州 · 廣式早茶', '點一籠蝦餃、一碟腸粉，再泡一壺茶。早茶慢慢吃，給一家人留足聊天的時間。']
      },
      {
        route: capitals,
        en: ['Hand-pulled noodles in Xi’an', 'After a walk on the city wall, try broad biangbiang noodles with garlic and a splash of sizzling chilli oil.'],
        zh: ['西安 · 油泼扯面', '从城墙下来，找家面馆尝尝宽扯面。蒜末和辣椒面上浇一勺热油，趁热拌匀。'], hant: ['西安 · 油潑扯麵', '從城牆下來，找家麵館嘗嘗寬扯麵。蒜末和辣椒粉上澆一勺熱油，趁熱拌勻。']
      },
      {
        route: southwest,
        en: ['Hotpot in Chengdu', 'Sharing a meal with different spice preferences? Ask for a divided pot with a mild broth on one side and a spicy broth on the other.'],
        zh: ['成都 · 鸳鸯火锅', '同行的人吃辣程度不同，可以点一口鸳鸯锅，一边清汤，一边红汤，各自涮喜欢的食材。'], hant: ['成都 · 鴛鴦火鍋', '同行的人吃辣程度不同，可以點一口鴛鴦鍋，一邊清湯，一邊紅湯，各自涮喜歡的食材。']
      }
    ]
  }
];
