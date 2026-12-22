// Keep photo dimensions and captions together when changing the order.
const scenes = {
  'great-wall': { width: 2048, height: 1152, en: 'Great Wall of China', zh: '万里长城', hant: '萬里長城' },
  'west-lake': { width: 1600, height: 1067, en: 'West Lake, Hangzhou', zh: '杭州 · 西湖', hant: '杭州 · 西湖' },
  shanghai: { width: 1920, height: 1080, en: 'Pudong, Shanghai', zh: '上海 · 浦东', hant: '上海 · 浦東' },
  temple: { width: 2048, height: 3072, en: 'Temple of Heaven, Beijing', zh: '北京 · 天坛祈年殿', hant: '北京 · 天壇祈年殿' },
  canton: { width: 960, height: 1707, en: 'Canton Tower, Guangzhou', zh: '广州 · 广州塔', hant: '廣州 · 廣州塔' },
  zhangjiajie: { width: 1740, height: 979, en: 'Zhangjiajie, Hunan', zh: '湖南 · 张家界', hant: '湖南 · 張家界' },
  guilin: { width: 1920, height: 1080, en: 'Yangshuo, Guilin', zh: '桂林 · 阳朔', hant: '桂林 · 陽朔' },
  jiuzhaigou: { width: 1920, height: 1280, en: 'Jiuzhaigou, Sichuan', zh: '四川 · 九寨沟', hant: '四川 · 九寨溝' }
};

export function galleryFor(collection) {
  const order = collection
    ? ['great-wall', 'zhangjiajie', 'shanghai', 'guilin', 'temple', 'jiuzhaigou', 'west-lake', 'canton']
    : ['great-wall', 'guilin', 'shanghai', 'zhangjiajie', 'west-lake', 'jiuzhaigou'];
  return order.map(id => ({ id, ...scenes[id] }));
}
