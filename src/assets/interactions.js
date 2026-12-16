'use strict';

const filters = [...document.querySelectorAll('[data-filter]')];
const cards = [...document.querySelectorAll('[data-route-card]')];
const offers = [...document.querySelectorAll('[data-tour-offer]')];
const listings = [...cards, ...offers];
const count = document.querySelector('#route-count');

const searchForm = document.querySelector('#tour-search');
const query = document.querySelector('#tour-query');
const suggestions = document.querySelector('#tour-suggestions');
const choices = [...suggestions.querySelectorAll('[data-suggest]')];
const trips = document.querySelector('#trips');
const report = document.querySelector('#search-report');
const searchTerm = document.querySelector('#search-term');
const noResults = document.querySelector('#no-results');
const zh = document.documentElement?.lang?.startsWith('zh');
const cityData = document.querySelector('#city-index')?.textContent;
const cities = cityData ? JSON.parse(cityData).cities : [];
const sights = [['长城','Great Wall'],['京剧','Peking Opera'],['故宫','Forbidden City'],['兵马俑','Terracotta Army'],['西湖','West Lake'],['大熊猫','Giant panda'],['外滩','The Bund'],['广州塔','Canton Tower'],['早茶','Dim sum'],['胡同','Hutongs'],['什刹海','Shichahai'],['首钢园','Shougang Park'],['高铁','High-speed rail']];
const destinationKey = value => value.normalize('NFKD').toLowerCase().replace(/[\p{M}\s'’ʼ-]/gu, '').replace(/(.{2,})市$/, '$1');
const destinations = cities.concat(sights).map(([cn, en], i) => ({
  city: i < cities.length,
  name: zh ? cn : en,
  label: zh ? cn + ' · ' + en : en + ' · ' + cn,
  keys: [destinationKey(cn), destinationKey(en)]
}));

// Keep names searchable across languages, even when the visible page uses only one.
const keywords = {
  beijing: 'beijing peking 北京 故宫 故宮 紫禁城 forbidden city palace museum great wall 长城 長城 慕田峪 mutianyu hutongs 胡同',
  xian: 'xian 西安 terracotta warriors army 兵马俑 兵馬俑 秦俑 train rail 高铁 高鐵',
  suzhou: 'suzhou 苏州 蘇州 拙政园 拙政園 garden gardens canals jiangnan 江南 jiangsu 江苏',
  hangzhou: 'hangzhou 杭州 西湖 west lake xihu 苏堤 zhejiang 浙江 jiangnan 江南',
  chengdu: 'chengdu 成都 四川 sichuan 熊猫 熊貓 大熊猫 大熊貓 giant panda pandas teahouse 茶馆 kuanzhai 宽窄巷子 川渝',
  chongqing: 'chongqing 重庆 重慶 洪崖洞 hongyadong yangtze cableway 山城 川渝',
  guangzhou: 'guangzhou 广州 廣州 广东 廣東 guangdong canton tower 珠江 陈家祠 早茶 点心 美食 food dim sum dimsum cantonese cuisine 广深',
  shenzhen: 'shenzhen 深圳 广东 廣東 guangdong 深圳湾 深圳灣 广深',
  shanghai: 'shanghai 上海 bund 外滩 外灘 yuyuan yu garden 豫园 豫園',
};

function normalise(value) {
  return value.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase()
    .replace(/['’‘ʼ`]/g, '')
    .replace(/\b(xi|bei|shang|hang|su|cheng|chong|guang|shen)[ -]+(an|jing|hai|zhou|du|qing|zhen)\b/g, '$1$2')
    .replace(/([\u3400-\u9fff]{2,})市(?=$|\s)/g, '$1')
    .replace(/\bhigh[ -]speed (?:trains?|rail(?:way)?)\b/g, ' 高铁 ')
    .replace(/\b(?:show me|i want to|i would like to|id like to|looking for)\b/g, ' ')
    .replace(/我想|想要|帮我|游览|打卡|推荐|[想去逛看吃坐玩的]/g, ' ')
    .replace(/西湖/g, ' 西湖 ').replace(/大熊[猫貓]/g, ' 熊猫 ')
    .replace(/\bterra[ -]+cotta\b/g, 'terracotta')
    .replace(/\bgreatwall\b/g, 'great wall')
    .replace(/\b(?:beijing only|only beijing)\b|只游北京|只遊北京|北京一地/g, ' beijing singlecity ')
    .replace(/\bsingle[ -]city\b|一地深游/g, ' singlecity ')
    .replace(/\bmulti[ -]?city\b|other cities|其他城市|多城|连线|連線/g, ' multicity ')
    .replace(/\b(four|five|six|seven|nine)(?=[ -]days?\b)/g, n => ({ four: 4, five: 5, six: 6, seven: 7, nine: 9 })[n])
    .replace(/([四五六七九])(?=[日天])/g, digit => ({ 四: 4, 五: 5, 六: 6, 七: 7, 九: 9 })[digit])
    .replace(/(\d+)\s*[天日]\s*[\d三四五六七八九]+\s*晚/g, ' $1 ')
    .replace(/(\d+)[ -]+days?\s*(?:and|\/|,)?\s*\d+[ -]+nights?\b/g, ' $1 ')
    .replace(/(\d+)[ -]*(?:days?\b|d(?:\d+n)?\b|天|日)/g, ' $1 ')
    .replace(/旅行|旅游|旅遊|私家|线路|線路|行程|中国|中國|游|遊/g, ' ')
    .replace(/(梅兰芳大剧院|早茶|美食|茶馆|熊[猫貓]|小吃|首[钢鋼]园|什[刹剎]海|京[剧劇]|小[团團]|后台|北京|西安|上海|苏州|蘇州|杭州|成都|重[庆慶]|[广廣]州|深圳|故[宫宮]|紫禁城|[长長]城|慕田峪|胡同|兵[马馬]俑|秦俑|高[铁鐵]|外[滩灘]|豫[园園])/g, ' $1 ')
    .replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
}

const index = listings.map(card => {
  const routeParts = card.id.split('-');
  const places = Object.entries(keywords).filter(([city]) => routeParts.includes(city));
  const extra = card.dataset.group === 'multi' ? 'multicity' : 'singlecity';
  const text = [extra, card.dataset.keywords || '', ...places.map(([, words]) => words), card.textContent].join(' ');
  return normalise(text).split(' ');
});

function matches(word, terms, duration) {
  if (/^\d+$/.test(word)) return word === duration || (word.length >= 6 && terms.includes(word));
  if (/\p{Script=Han}/u.test(word)) return terms.some(term => term.includes(word));
  return terms.some(term => term.startsWith(word));
}

// Each row contains its own photo on small screens and without JavaScript.
function setupRoutePreview() {
  if (!cards.length) return;
  const view = document.querySelector('.journey-view');
  if (!view) return;

  for (const card of cards) {
    const panel = card.querySelector('details');
    const figure = document.createElement('figure');
    const photo = panel.querySelector('img').cloneNode(false);
    const caption = document.createElement('figcaption');
    const heading = document.createElement('strong');
    heading.textContent = panel.querySelector('.route-title').textContent;
    caption.append(heading, panel.querySelector('.route-summary').cloneNode(true));
    figure.append(photo, caption);
    view.append(figure);
    const select = () => {
      if (card.hidden) return;
      view.querySelector('.shown')?.classList.remove('shown');
      cards.find(item => item.classList.contains('previewing'))?.classList.remove('previewing');
      card.classList.add('previewing');
      figure.classList.add('shown');
    };
    panel.addEventListener('toggle', () => { if (panel.open) select(); });
    panel.addEventListener('focusin', select);
    panel.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse' && !cards.some(item => !item.hidden && item.querySelector('details').open)) select();
    });
    card.addEventListener('preview-route', select);
  }
  view.parentElement.classList.add('has-preview');
  cards[0].dispatchEvent(new Event('preview-route'));
}
setupRoutePreview();

function showCards(filter, searching = false) {
  const city = destinations.find(item => item.city && item.keys.includes(destinationKey(query.value)));
  const words = normalise(city ? city.keys[1] : query.value).split(' ').filter(word =>
    word && !/^(?:a|an|and|to|from|the|in|at|of|for|via|with|visit|see|explore|china|private|tours?|trips?|itinerar(?:y|ies)|[从從至到与與和])$/.test(word));
  filters.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.filter === filter)));
  listings.forEach((card, i) => {
    const panel = card.querySelector('details');
    if (panel) panel.open = false;
    card.hidden = (filter !== 'all' && card.dataset.group !== filter)
      || (city ? !card.id.split('-').includes(city.keys[1])
               : !words.every(word => matches(word, index[i], card.dataset.days)));
  });
  const visible = cards.filter(card => !card.hidden);
  const visibleCount = visible.length + offers.filter(offer => !offer.hidden).length;
  const browser = document.querySelector('.route-browser');
  if (browser) browser.hidden = visible.length === 0;
  const preview = visible[0];
  preview?.dispatchEvent(new Event('preview-route'));
  if (visibleCount === 1 && preview) preview.querySelector('details').open = true;
  searchTerm.textContent = query.value.trim();
  report.hidden = !searching || !searchTerm.textContent;
  noResults.hidden = visibleCount !== 0;
  updateCityPlan(visibleCount === 0 ? city : null);
  count.textContent = visibleCount === 1 ? count.dataset.one : count.dataset.many.replace('{count}', visibleCount);
}

function closeSuggestions() {
  suggestions.hidden = true;
  query.setAttribute('aria-expanded', 'false');
}

function showSuggestions() {
  const value = destinationKey(query.value);
  if (!value) return closeSuggestions();
  const results = destinations.filter(entry => entry.keys.some(key => key.startsWith(value)))
    .sort((a,b) => Number(b.keys.includes(value)) - Number(a.keys.includes(value)));
  choices.forEach((button, i) => {
    const item = results[i];
    button.hidden = !item;
    if (item) {
      button.dataset.suggest = item.name;
      button.querySelector('span').textContent = item.label;
    }
  });
  if (!results.length) return closeSuggestions();
  const bounds = searchForm.getBoundingClientRect();
  const below = window.innerHeight - bounds.bottom;
  const above = bounds.top;
  suggestions.classList.toggle('above', below < 305 && above > below);
  suggestions.hidden = false;
  suggestions.scrollTop = 0;
  query.setAttribute('aria-expanded', 'true');
}

function updateCityPlan(city) {
  const pane = document.querySelector('.city-planning');
  pane.hidden = !city;
  document.querySelector('#empty-title').hidden = !!city;
  document.querySelector('#empty-tip').hidden = !!city;
  if (!city) return;
  pane.querySelector('h3').textContent = zh ? city.name + '旅行计划' : 'Planning a trip to ' + city.name;
  pane.querySelector('p').textContent = zh ? '暂未展示' + city.name + '的逐日行程。可以先把这里作为旅行的一站，核对抵达和离开的交通，再决定停留几晚、是否连游附近城市。'
        : 'We haven’t listed a day-by-day route for ' + city.name + ' yet. Start by checking your arrival and departure options, then decide how many nights to stay and which nearby cities to add.';
}

function focusTrips() {
  trips.tabIndex = -1;
  trips.focus({ preventScroll: true });
  trips.scrollIntoView({ block: 'start' });
}

function setFilter(filter) {
  query.value = '';
  closeSuggestions();
  showCards(filter);
}

query.addEventListener('focus', showSuggestions);
query.addEventListener('click', showSuggestions);
query.addEventListener('input', showSuggestions);
for (const eventType of ['pointerdown', 'focusin']) {
  document.addEventListener(eventType, event => {
    if (event.target !== query && !suggestions.contains(event.target)) closeSuggestions();
  });
}

searchForm.addEventListener('keydown', event => {
  if (event.isComposing || (event.target !== query && !suggestions.contains(event.target))) return;
  if (event.key === 'Escape' && !suggestions.hidden) {
    event.preventDefault();
    query.focus();
    closeSuggestions();
  }
  if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
  if (suggestions.hidden) showSuggestions();
  if (suggestions.hidden) return;
  event.preventDefault();
  if (suggestions.hidden) return;
  const available = [query, ...choices.filter(button => !button.hidden)];
  const step = event.key === 'ArrowDown' ? 1 : -1;
  available[(available.indexOf(event.target) + step + available.length) % available.length].focus();
});

choices.forEach(button => button.addEventListener('click', event => {
  event.preventDefault();
  query.value = button.dataset.suggest;
  searchForm.requestSubmit();
}));

searchForm.addEventListener('submit', event => {
  event.preventDefault();
  closeSuggestions();
  showCards('all', true);
  focusTrips();
});

filters.forEach((button) => button.addEventListener('click', () => setFilter(button.dataset.filter)));
document.querySelectorAll('[data-reset-search]').forEach(button => button.addEventListener('click', () => {
  setFilter('all');
  focusTrips();
}));

function setupGallery() {
  const slides = [...document.querySelectorAll('.hero-slide[data-slide]')];
  if (slides.length < 2) return;
  const dots = document.querySelectorAll('[data-slide-to]');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let activeSlide = 0;
  let timer;

  function scheduleSlide() {
    clearTimeout(timer);
    if (reducedMotion.matches || document.hidden) return;
    timer = setTimeout(() => selectSlide(activeSlide + 1), 4200);
  }

  function selectSlide(next) {
    activeSlide = next % slides.length;
    slides.forEach((slide, index) => {
      slide.classList.toggle('is-active', index === activeSlide);
      slide.setAttribute('aria-hidden', String(index !== activeSlide));
    });
    dots.forEach(dot => dot.setAttribute('aria-pressed', String(Number(dot.dataset.slideTo) === activeSlide)));
    scheduleSlide();
  }

  dots.forEach(dot => dot.addEventListener('click', () => selectSlide(Number(dot.dataset.slideTo))));
  reducedMotion.addEventListener?.('change', scheduleSlide);
  document.addEventListener('visibilitychange', scheduleSlide);
  scheduleSlide();
}

setupGallery();

function openLinkedItinerary() {
  if (window.location.hash === '#faq-destinations') {
    document.querySelector('#faq-destinations').open = true;
    return;
  }
  const linkedCard = cards.find((card) => '#' + card.id === window.location.hash);
  if (!linkedCard) return;
  if (linkedCard.hidden) {
    setFilter('all');
    linkedCard.scrollIntoView({ block: 'start' });
  }
  linkedCard.querySelector('details').open = true;
}

openLinkedItinerary();
window.addEventListener('hashchange', openLinkedItinerary);

// Keep the underlying itinerary reachable even when a search has filtered it out.
for (const tile of document.querySelectorAll('.pick-tile')) {
  const panel = document.getElementById(tile.getAttribute('aria-controls'));
  tile.addEventListener('click', () => {
    panel.showModal();
    panel.querySelector('ol').scrollTop = 0;
  });
  panel.querySelector('.pick-close').addEventListener('click', () => panel.close());
  panel.addEventListener('click', event => {
    if (event.target === panel) panel.close();
  });
  for (const link of panel.querySelectorAll('a[href^="#"]')) {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
      const route = document.getElementById(link.hash.slice(1));
      if (!route) return;
      event.preventDefault();
      panel.close();
      if (route.hidden) setFilter('all');
      route.querySelector('details').open = true;
      route.querySelector('summary').focus({ preventScroll: true });
      if (window.location.protocol !== 'about:' && window.location.hash !== link.hash) window.location.hash = link.hash;
      else route.scrollIntoView({ block: 'start' });
    });
  }
}

const menu = document.querySelector('.menu');
const navigation = document.querySelector('#navigation');
function toggleNav(open) {
  menu.setAttribute('aria-expanded', String(open));
  navigation.classList.toggle('is-open', open);
}
menu.addEventListener('click', () => toggleNav(menu.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) toggleNav(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('is-open')) {
    toggleNav(false);
    menu.focus();
  }
});

const form = document.querySelector('#trip-form');
if (form) {
  const enquiry = document.querySelector('#enquiry');
  const routeSelect = document.querySelector('#trip-route');
  const previewButton = document.querySelector('#preview-button');
  const result = document.querySelector('#enquiry-result');
  const summary = document.querySelector('#enquiry-summary');
  const copyButton = document.querySelector('#enquiry-copy');
  const copyStatus = document.querySelector('#copy-status');

  document.querySelectorAll('[data-quote-route]').forEach((button) => {
    button.addEventListener('click', () => {
      routeSelect.value = button.dataset.quoteRoute;
      result.hidden = true;
      copyStatus.textContent = '';
      enquiry.scrollIntoView();
      routeSelect.focus({ preventScroll: true });
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const formFields = [...form.querySelectorAll('[data-field-label]')];
    const lines = [form.dataset.routeLabel + ' — ' + routeSelect.selectedOptions[0].textContent];

    formFields.forEach((field) => {
      const value = field.value.trim();
      if (value) lines.push(field.dataset.fieldLabel + ' — ' + value);
    });

    summary.value = lines.join('\n');
    result.hidden = false;
    copyStatus.textContent = '';
    summary.focus();
  });

  copyButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(summary.value);
      copyStatus.textContent = form.dataset.copied;
    } catch {
      summary.focus();
      summary.select();
      copyStatus.textContent = form.dataset.selectSummary;
    }
  });

  previewButton.disabled = false;
  form.addEventListener('input', () => {
    result.hidden = true;
    copyStatus.textContent = '';
  });
}
