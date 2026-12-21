// Regular on-site adult prices in CNY. For seasonal rows, prices follow the
// dates in the column headings. The first row is also shown on sight cards.
const gate = ['大门票','大門票','Admission'];
const combo = ['联票','聯票','Combo ticket'];
const visit = ['参观票','參觀票','Admission'];
const street = ['街区步行','街區步行','Street access'];
const park = ['入园','入園','Park entry'];
const seasons = [['4–10 月','4–10 月','Apr–Oct'],['11–3 月','11–3 月','Nov–Mar']];
const city = 'https://english.beijing.gov.cn/';
const parks = 'https://gygl.beijing.gov.cn/mlgy/mlgy_lsmy/201911/';
const gardens = 'https://yllhj.beijing.gov.cn/ztxx/kpjd/202312/';
const metro = city + 'specials/beijinglifeonthesubway/landmarksalongthesubwaylines/';

export default {
  palace: {
    source:'https://www.dpm.org.cn/Visit.html',
    periods:seasons, rows:[[gate,60,40]],
    note:['珍宝馆和钟表馆另售门票，每馆 10 元。','珍寶館和鐘錶館另售門票，每館 10 元。','The Treasure Gallery and the Gallery of Clocks each cost an extra ¥10.']
  },
  mutianyu: {
    source:'https://www.bjhr.gov.cn/zwgk/zfxxgkjg/qzfbmdh/fzggwdh/fgzdly/202405/t20240528_3696959.html',
    rows:[[gate,40],[['明信片门票','明信片門票','Postcard ticket'],45]],
    note:['摆渡车、缆车和滑道另收费。','擺渡車、纜車和滑道另收費。','Shuttle buses, cable cars and the toboggan cost extra.']
  },
  summer: {
    source:gardens+'t20231222_3508035.shtml',
    periods:seasons, rows:[[gate,30,20],[combo,60,50]],
    note:['联票含佛香阁、德和园、苏州街和文昌院。','聯票含佛香閣、德和園、蘇州街和文昌院。','The combo adds the Tower of Buddhist Incense, the Garden of Virtue and Harmony, Suzhou Street and Wenchang Gallery.']
  },
  heaven: {
    source:parks+'t20191129_733103.html',
    periods:seasons, rows:[[gate,15,10],[combo,34,28]],
    note:['参观祈年殿、回音壁和圜丘可选联票。','參觀祈年殿、迴音壁和圜丘可選聯票。','Choose the combo to visit the Hall of Prayer for Good Harvests, the Echo Wall and the Circular Mound Altar.']
  },
  jingshan: {
    source:parks+'t20191129_732675.html',
    rows:[[['日常门票','日常門票','Regular entry'],2],[['部分活动期间','部分活動期間','Selected events'],10]]
  },
  beihai: {
    source:gardens+'t20231222_3508028.shtml',
    periods:seasons, rows:[[gate,10,5],[combo,20,15]],
    note:['游船单独购票。','遊船單獨購票。','Boat rides are ticketed separately.']
  },
  lake: {
    source:'https://yllhj.beijing.gov.cn/ggfw/bjsggml/lsmy/202206/t20220613_2738161.shtml',
    rows:[[['湖边步道','湖邊步道','Lakeside paths'],0]],
    note:['游船单独购票。','遊船單獨購票。','Boat rides are ticketed separately.']
  },
  gubei: {
    source:'https://m.wtown.com/phone/ticket/details_459.html',
    rows:[[['水镇门票','水鎮門票','Water town'],120]],
    note:['司马台长城需另购门票。','司馬臺長城需另購門票。','The Simatai Great Wall requires a separate ticket.']
  },
  tiananmen: {
    source:'https://tamgw.beijing.gov.cn/zhengwugongkai/tzgg/202609/t20260924_4880476.html',
    rows:[[['广场参观','廣場參觀','Square access'],0]],
    note:['请提前实名预约。登天安门城楼需另购票。','請提前實名預約。登天安門城樓需另購票。','Reserve in advance with ID. Tiananmen Gate Tower requires a separate ticket.']
  },
  museum: {
    source:'https://pcticket.chnmuseum.cn/',
    rows:[[['常设展览','常設展覽','Permanent galleries'],0]],
    note:['需实名预约，部分特展另收费。','需實名預約，部分特展另收費。','Reserve with ID. Some special exhibitions cost extra.']
  },
  gong: {
    source:'https://www.pgm.org.cn/pgm/pwfw/202307/3cbdbeee2c9d4c6584c6a8afbab7b21a.shtml',
    rows:[[visit,40]],
    note:['凭购票时使用的有效证件入馆。','憑購票時使用的有效證件入館。','Bring the same ID you used to book.']
  },
  yonghe: {
    source:city+'specials/strollthroughbeijing/templesandancientpagodas/202611/t20261110_4940048.html',
    rows:[[visit,25]]
  },
  guozijian: {
    source:city+'specials/strollthroughbeijing/lifeintheoldcity/202611/t20261109_4938486.html',
    rows:[[['孔庙与国子监','孔廟與國子監','Both sites'],30]]
  },
  drum: {
    source:city+'specials/strollthroughbeijing/ajourneyalongthecentralaxis/202611/t20261109_4938357.html',
    prefix:['双楼联票','雙樓聯票','Both towers'],
    rows:[[['双楼联票','雙樓聯票','Both towers'],30],[['鼓楼','鼓樓','Drum Tower'],20],[['钟楼','鐘樓','Bell Tower'],15]]
  },
  hutong: {
    source:metro+'line6/202206/t20220624_2750389.html',
    rows:[[street,0]]
  },
  qianmen: {
    source:metro+'line2/202206/t20220624_2750319.html',
    rows:[[street,0]],
    note:['乘坐有轨电车需另购票。','乘坐有軌電車需另購票。','A separate ticket is required for the tram.']
  },
  wangfujing: {
    source:metro+'line1/202206/t20220624_2750302.html',
    rows:[[street,0]]
  },
  ditan: {
    source:parks+'t20191129_734014.html',
    rows:[[gate,2],[['皇祇室另收','皇祇室另收','Imperial House add-on'],5]]
  },
  ncpa: {
    source:'https://www.chncpa.org/cgyl_278/cggp/',
    prefix:['参观','參觀','Tour'],
    rows:[[['入院参观','入院參觀','Building visit'],40],[['外观','外觀','Exterior'],0]],
    note:['演出按场次和座位单独售票。','演出按場次和座位單獨售票。','Performances are ticketed separately by show and seat.']
  },
  theatre: {
    source:'https://www.bjmlfdjy.cn/',
    link:['演出排期','演出排期','Show calendar'],
    rows:[[['演出票','演出票','Show tickets'],null]],
    note:['票价随剧目、场次和座位变化，请查看当日演出票档。','票價隨劇目、場次和座位變化，請查看當日演出票檔。','Select a performance and seat to see the face value of your ticket.']
  },
  olympic: {
    source:'https://s.visitbeijing.com.cn/attraction/118019',
    rows:[[['公园公共区域','公園公共區域','Public areas'],0]],
    note:['进入鸟巢、水立方等场馆参观需单独购票。','進入鳥巢、水立方等場館參觀需單獨購票。','The Bird’s Nest and Water Cube each require a separate ticket for indoor visits.']
  },
  cctv: {
    source:'https://www.beijing.gov.cn/renwen/zt/jcxclyjc/ldzn/xltj/202602/t20260209_4503506.html',
    link:['街区指南','街區指南','Area guide'],
    rows:[[['公共步道','公共步道','Public walkways'],0]],
    note:['可在街边欣赏建筑外观，楼内参观请先确认开放范围。','可在街邊欣賞建築外觀，樓內參觀請先確認開放範圍。','View the skyline from the street. Check visitor access before going inside any of the towers.']
  },
  art: {
    source:city+'travellinginbeijing/attractions/202603/t20260323_4563864.html',
    rows:[[park,0]],
    note:['部分美术馆和展览单独售票。','部分美術館和展覽單獨售票。','Some galleries and exhibitions charge admission.']
  },
  steel: {
    source:'https://big5.visitbeijing.com.cn/article/4Qg3YoANPMG',
    rows:[[park,0]],
    note:['部分场馆和活动另收费。','部分場館和活動另收費。','Some venues and events charge admission.']
  },
  badaling: {
    source:city+'travellinginbeijing/attractions/202603/t20260320_4562521.html',
    periods:seasons, rows:[[['日间门票','日間門票','Day entry'],40,35]],
    note:['索道和滑车需另购票。','索道和滑車需另購票。','Cable cars and the pulley ride cost extra.']
  },
  yuanming: {
    source:'https://www.yuanmingyuanpark.cn/pw/mmp/202004/t20200430_4402175.html',
    rows:[[gate,10],[['通票','通票','Full pass'],25]],
    note:['通票含西洋楼遗址区和全景模型展，单买两处分别为 15 元和 10 元。','通票含西洋樓遺址區和全景模型展，單買兩處分別為 15 元和 10 元。','The pass includes the European Palaces ruins and the model exhibition. Separately, they cost ¥15 and ¥10.']
  },
  fragrant: {
    source:'https://www.xiangshanpark.com/mobi/',
    periods:[['旺季','旺季','Peak'],['淡季','淡季','Off-peak']],
    rows:[[gate,10,5],[combo,15,14]],
    note:['旺季为 4 月 1 日至 11 月 15 日，其余日期为淡季。碧云寺单独购票 10 元。','旺季為 4 月 1 日至 11 月 15 日，其餘日期為淡季。碧雲寺單獨購票 10 元。','Peak season runs from April 1 to November 15. A separate Biyun Temple ticket costs ¥10.']
  },
  botanic: {
    source:'https://chnbg.cn/detail/1589.html',
    prefix:['南北两园','南北兩園','Both gardens'],
    rows:[[['南北两园','南北兩園','Both gardens'],10],[['仅北园','僅北園','North Garden'],5],[['北园套票','北園套票','North Garden pass'],50]],
    note:['北园套票含展览温室和卧佛寺，仅限北园。','北園套票含展覽溫室和臥佛寺，僅限北園。','The North Garden pass includes the conservatory and Reclining Buddha Temple. It covers only the North Garden.']
  },
  tombs: {
    source:'https://www.mingshisanling.com/page/ticket_notice.html',
    periods:seasons, perSite:true,
    rows:[[['定陵','定陵','Dingling'],60,40],[['长陵','長陵','Changling'],45,30],[['昭陵','昭陵','Zhaoling'],30,20],[['总神道','總神道','Sacred Way'],30,20]],
    note:['各景点分别售票。','各景點分別售票。','Each site has its own ticket.']
  },
  zoo: {
    source:parks+'t20191129_732962.html',
    periods:seasons, rows:[[gate,15,10],[combo,19,14]],
    note:['联票含熊猫馆。','聯票含熊貓館。','The combo includes the Panda House.']
  },
  universal: {
    source:'https://www.universalbeijingresort.com/zh_CN/price-calendar',
    link:['票价日历','票價日曆','Price calendar'],
    from:true,
    rows:[[['影城单日票','影城單日票','One-day park ticket'],418],[['城市大道','城市大道','CityWalk'],0]],
    note:['主题公园按入园日期定价，优速通另购。','主題公園按入園日期定價，優速通另購。','Theme park prices vary by date. Universal Express is sold separately.']
  },
  lugou: {
    source:'https://www.visitbeijing.com.cn/article/4OcMki0TMoa?device=amp',
    prefix:['卢沟桥','盧溝橋','Bridge'],
    rows:[[['卢沟桥','盧溝橋','Lugou Bridge'],20],[['宛平城街区','宛平城街區','Wanping streets'],0],[['宛平城墙','宛平城牆','City wall'],30]],
    note:['桥票含卢沟桥历史博物馆。','橋票含盧溝橋歷史博物館。','The bridge ticket includes the Lugou Bridge History Museum.']
  }
};
