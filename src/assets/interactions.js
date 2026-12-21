'use strict';

const filters = [...document.querySelectorAll('[data-filter]')];
const offers = [...document.querySelectorAll('[data-tour-offer]')];
const offerGrid = document.querySelector('.tour-offers');
const count = document.querySelector('#route-count');

const searchForm = document.querySelector('#tour-search');
const query = document.querySelector('#tour-query');
const suggestions = document.querySelector('#tour-suggestions');
const choices = [...suggestions.querySelectorAll('[data-suggest]')];
const trips = document.querySelector('#trips');
const report = document.querySelector('#search-report');
const searchTerm = document.querySelector('#search-term');
const noResults = document.querySelector('#no-results');
const hant = document.documentElement.lang === 'zh-Hant';
const cityData = document.querySelector('#city-index')?.textContent;
const cities = cityData ? JSON.parse(cityData).cities : [];
const sights = [
  ['长城','Great Wall','長城'], ['京剧','Peking Opera','京劇'], ['故宫','Forbidden City','故宮'],
  ['兵马俑','Terracotta Army','兵馬俑'], ['西湖','West Lake'], ['大熊猫','Giant panda','大熊貓'],
  ['外滩','The Bund','外灘'], ['广州塔','Canton Tower','廣州塔'], ['早茶','Dim sum'], ['胡同','Hutongs'],
  ['什刹海','Shichahai','什剎海'], ['首钢园','Shougang Park','首鋼園'], ['高铁','High-speed rail','高鐵'],
  ['古北水镇','Gubei Water Town','古北水鎮'], ['烤鸭','Peking duck','烤鴨'], ['颐和园','Summer Palace','頤和園'],
  ['慕田峪','Mutianyu'], ['八达岭','Badaling','八達嶺'], ['黄浦江','Huangpu River','黃浦江']
];
const destinationKey = value => value.normalize('NFKD').toLowerCase().replace(/[\p{M}\s'’ʼ-]/gu, '').replace(/(.{2,})市$/, '$1');
// A third column stores Traditional Chinese names only when their spelling differs.
const destinations = cities.concat(sights).map(([cn, en, traditional = cn], i) => {
  return {
    city: i < cities.length,
    name: hant ? traditional : en,
    label: hant ? traditional + ' · ' + en : en + ' · ' + traditional,
    keys: [destinationKey(cn), destinationKey(en), destinationKey(traditional)]
  };
});

function normalise(value) {
  return value.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase()
    .replace(/['’‘ʼ`]/g, '')
    .replace(/\b(xi|bei|shang|hang|su|cheng|chong|guang|shen)[ -]+(an|jing|hai|zhou|du|qing|zhen)\b/g, '$1$2')
    .replace(/([\u3400-\u9fff]{2,})市(?=$|\s)/g, '$1')
    .replace(/\bhigh[ -]speed (?:trains?|rail(?:way)?)\b/g, ' 高铁 ')
    .replace(/\b(?:show me|i want to|i would like to|id like to|looking for)\b/g, ' ')
    .replace(/我想|想要|[帮幫]我|[游遊][览覽]|打卡|推[荐薦]|[想去逛看吃坐玩的]/g, ' ')
    .replace(/西湖/g, ' 西湖 ').replace(/大熊[猫貓]/g, ' 熊猫 ')
    .replace(/\bterra[ -]+cotta\b/g, 'terracotta')
    .replace(/\bgreatwall\b/g, 'great wall')
    .replace(/\b(?:beijing only|only beijing)\b|只游北京|只遊北京|北京一地/g, ' beijing singlecity ')
    .replace(/\bsingle[ -]city\b|一地深[游遊]|單城深度遊/g, ' singlecity ')
    .replace(/\bmulti[ -]?city\b|other cities|其他城市|多城之旅|多城|连线|連線/g, ' multicity ')
    .replace(/\b(one|two|three|four|five|six|seven|eight|nine|ten)(?=[ -](?:days?|nights?)\b)/g,
      n => ({ one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10 })[n])
    .replace(/[一二两兩三四五六七八九十](?=\s*[日天晚夜])/g, n => /[两兩]/.test(n) ? 2 : '〇一二三四五六七八九十'.indexOf(n))
    .replace(/(\d+)\s*[天日]\s*\/?\s*\d+\s*[晚夜]/g, ' $1 ')
    .replace(/(\d+)[ -]+days?\s*(?:and|\/|,)?\s*\d+[ -]+nights?\b/g, ' $1 ')
    .replace(/(\d+)[ -]*(?:days?\b|d(?:\d+n)?\b|天|日)/g, ' $1 ')
    .replace(/旅行|旅游|旅遊|私家|线路|線路|路線|行程|中国|中國|跟[团團][游遊]?|游|遊/g, ' ')
    .replace(/(古北水[镇鎮]|烤[鸭鴨]|[饺餃]子|八[达達][岭嶺]|[颐頤]和[园園]|[黄黃]浦江|视频|影片)/g, ' $1 ')
    .replace(/(梅[兰蘭]芳大[剧劇]院|早茶|美食|茶[馆館]|熊[猫貓]|小吃|首[钢鋼][园園]|什[刹剎]海|京[剧劇]|小[团團]|后台|後[台臺]|北京|西安|上海|苏州|蘇州|杭州|成都|重[庆慶]|[广廣]州|深圳|故[宫宮]|紫禁城|[长長]城|慕田峪|胡同|兵[马馬]俑|秦俑|高[铁鐵]|外[滩灘]|豫[园園])/g, ' $1 ')
    .replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
}

const index = offers.map(card => {
  const places = card.id.split('-').slice(1, -1);
  const extra = card.dataset.group === 'multi' ? 'multicity' : 'singlecity';
  const text = [extra, card.dataset.keywords || '', ...places, card.textContent].join(' ');
  return normalise(text).split(' ');
});

function matches(word, terms, duration) {
  if (/^\d+$/.test(word)) return word === duration || (word.length >= 3 && terms.includes(word));
  if (/\p{Script=Han}/u.test(word)) return terms.some(term => term.includes(word));
  return terms.some(term => term.startsWith(word));
}

// Use the same group limits and departure calendar as the Beijing activity list.
const productIndex = JSON.parse(document.querySelector('#bj-data').textContent).products;
const productOf = card => productIndex[card.querySelector('[data-tour]').dataset.tour];
const searchDate = document.querySelector('#hs-date');
const searchGuests = document.querySelector('#hs-guests');
const dateLabel = searchDate.querySelector('span');
const noDateLabel = dateLabel.textContent;
const dayGrid = document.querySelector('.hs-grid');
const calendarTitle = document.querySelector('#hs-month');
const currentDay = new Date(Date.now()+8*3600000).toISOString().slice(0,10);
const availableDates = [...new Set(Object.values(productIndex).flatMap(p=>p.dates))].filter(d=>d>currentDay).sort();
// Include months without a departure so either end can fall on a non-tour day.
const monthsWithTours = [];
const monthCursor = new Date(currentDay+'T00:00:00Z');
monthCursor.setUTCDate(monthCursor.getUTCDate()+1);
monthCursor.setUTCDate(1);
while(availableDates.length && monthCursor.toISOString().slice(0,10)<=availableDates.at(-1)) {
  monthsWithTours.push(monthCursor.toISOString().slice(0,7));
  monthCursor.setUTCMonth(monthCursor.getUTCMonth()+1);
}
const dateFormat = (iso,options)=>new Intl.DateTimeFormat(hant?'zh-Hant':'en-GB',
  { timeZone:'UTC',...options }).format(new Date(iso+'T00:00:00Z'));
const partyLabel = n=>hant ? n+' 位旅客' : n+(n===1?' traveller':' travellers');
const searchState = {date:'',end:'',people:2};
const rangeHint = document.querySelector('#hs-range-hint');
const oneDay = document.querySelector('#hs-one');
let anchorDay = '';
function rangeText(start,end,full=false) {
  if(!start)return '';
  const from = new Date(start+'T00:00:00Z');
  const to = new Date(end+'T00:00:00Z');
  if(hant) {
    const label = (day,year,month) => (year?day.getUTCFullYear()+'年':'')+
      (month?(day.getUTCMonth()+1)+'月':'')+day.getUTCDate()+'日';
    const first = label(from,full,true);
    return start===end ? first : first+'–'+label(to,full && from.getUTCFullYear()!==to.getUTCFullYear(),start.slice(0,7)!==end.slice(0,7));
  }
  const format = new Intl.DateTimeFormat('en-GB',{
    timeZone:'UTC',month:'short',day:'numeric',...(full?{year:'numeric'}:{})
  });
  // formatRange inserts both years for cross-year windows even when 'year' is omitted.
  if(!full && start.slice(0,4)!==end.slice(0,4))return format.format(from)+' – '+format.format(to);
  return format.formatRange(from,to);
}
function firstDeparture(product,selection) {
  if(!selection?.date)return '';
  return product.dates.find(day=>day>currentDay && day>=selection.date && day<=selection.end) || '';
}
let activeSearch = null, monthIndex = 0, openPanel = null;
const eligible = (product,people)=>!product.limit || people<=product.limit;
function syncParty() {
  const n = searchState.people;
  searchGuests.querySelector('span').textContent = partyLabel(n);
  document.querySelector('#hs-counter output').value = n;
  document.querySelector('[data-hs-step="-1"]').disabled = n<=1;
  document.querySelector('[data-hs-step="1"]').disabled = n>=10;
}
function setDeparture(date,end=date) {
  searchState.date = date;
  searchState.end = end;
  const full = rangeText(date,end,true);
  dateLabel.textContent = rangeText(date,end) || noDateLabel;
  searchDate.classList.toggle('has-range',date!==end);
  searchDate.setAttribute('aria-label',date ? noDateLabel+' · '+full : noDateLabel);
  searchDate.title = full;
}
function paintRange(preview='') {
  let {date:start,end} = searchState;
  if(anchorDay && preview) {
    start = preview<anchorDay ? preview : anchorDay;
    end = preview>anchorDay ? preview : anchorDay;
  }
  for(const cell of dayGrid.children) {
    const day=cell.dataset.hsDay;
    const edge=day===start || day===end;
    cell.setAttribute('aria-pressed',String(day>=searchState.date && day<=searchState.end));
    cell.classList.toggle('hs-edge',edge);
    cell.classList.toggle('hs-inside',day>start && day<end);
    cell.classList.toggle('hs-first',day===start && start!==end && !cell.classList.contains('hs-sunday'));
    cell.classList.toggle('hs-last',day===end && start!==end && !cell.classList.contains('hs-monday'));
  }
}
function updateRangeHint() {
  oneDay.hidden=!anchorDay;
  if(anchorDay) {
    const stamp=rangeText(anchorDay,anchorDay);
    rangeHint.textContent=hant ? stamp+' 起 · 請選擇結束日期' : 'From '+stamp+' · Choose an end date';
  } else if(searchState.date) {
    rangeHint.textContent=rangeText(searchState.date,searchState.end,true);
  } else {
    rangeHint.textContent=hant ? '請選擇最早和最晚出發日' : 'Choose a start and end date';
  }
}
function drawDepartures() {
  updateRangeHint();
  const month = monthsWithTours[monthIndex];
  const prev = searchForm.querySelector('[data-hs-month="-1"]');
  const next = searchForm.querySelector('[data-hs-month="1"]');
  prev.disabled = monthIndex===0;
  next.disabled = monthIndex>=monthsWithTours.length-1;
  dayGrid.replaceChildren();
  if(!month) {
    rangeHint.textContent = '';
    calendarTitle.textContent = hant ? '暫無班期' : 'No departures';
    return;
  }
  calendarTitle.textContent = dateFormat(month+'-01',{month:'long',year:'numeric'});
  const [year,number] = month.split('-').map(Number);
  const length = new Date(Date.UTC(year,number,0)).getUTCDate();
  const weekday = new Date(Date.UTC(year,number-1,1)).getUTCDay();
  for(let i=1;i<=length;i++) {
    const iso = month+'-'+String(i).padStart(2,'0');
    const cell = document.createElement('button');
    cell.type = 'button';
    cell.textContent = i;
    cell.dataset.hsDay = iso;
    const column=(weekday+6+i-1)%7+1;
    if(i===1) cell.style.gridColumnStart = column;
    if(column===1 || i===1) cell.classList.add('hs-monday');
    if(column===7 || i===length) cell.classList.add('hs-sunday');
    cell.disabled = iso<=currentDay;
    const hasTour = !cell.disabled && Object.values(productIndex).some(p=>eligible(p,searchState.people)&&p.dates.includes(iso));
    cell.classList.toggle('hs-available',hasTour);
    cell.setAttribute('aria-label',dateFormat(iso,{dateStyle:'full'})+(hasTour?(hant?'，有班期':', departure available'):''));
    dayGrid.append(cell);
  }
  paintRange();
}
function closePanel(focus=false) {
  if(!openPanel)return;
  const {trigger,panel}=openPanel;
  anchorDay='';
  openPanel=null;
  panel.hidden=true;
  trigger.setAttribute('aria-expanded','false');
  if(focus)trigger.focus({preventScroll:true});
}
function positionPanel() {
  if(!openPanel)return;
  const {trigger,panel}=openPanel;
  const box=searchForm.getBoundingClientRect();
  const target=trigger.getBoundingClientRect();
  const left=Math.max(10,Math.min(target.left+(target.width-panel.offsetWidth)/2,innerWidth-panel.offsetWidth-16));
  panel.style.left=(left-box.left)+'px';
  panel.classList.toggle('hs-up',box.top>panel.offsetHeight+12 && innerHeight-box.bottom<panel.offsetHeight+18);
}
for(const trigger of [searchDate,searchGuests]) {
  const panel=document.getElementById(trigger.getAttribute('aria-controls'));
  trigger.addEventListener('click',()=>{
    if(openPanel?.trigger===trigger) return closePanel();
    closePanel();
    closeSuggestions();
    if(trigger===searchDate) {
      monthIndex = Math.max(0,monthsWithTours.indexOf(searchState.date.slice(0,7)));
      drawDepartures();
    }
    openPanel={trigger,panel};
    trigger.setAttribute('aria-expanded','true');
    panel.hidden=false;
    positionPanel();
    panel.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'});
  });
}
window.addEventListener('resize',positionPanel);
for(const type of ['pointerdown','focusin'])document.addEventListener(type,e=>{
  if(openPanel&&!openPanel.panel.contains(e.target)&&!openPanel.trigger.contains(e.target))closePanel();
});
searchForm.addEventListener('keydown',e=>{
  if(e.key==='Escape' && openPanel){e.preventDefault();closePanel(true);}
});
for(const btn of searchForm.querySelectorAll('[data-hs-month]')){
  btn.onclick=()=>{
    monthIndex+=Number(btn.dataset.hsMonth);
    drawDepartures();
    openPanel.panel.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'});
  };
}
dayGrid.addEventListener('click',e=>{
  const day=e.target.closest('[data-hs-day]:enabled');
  if(!day)return;
  const iso=day.dataset.hsDay;
  if(!anchorDay) {
    anchorDay=iso;
    setDeparture(iso);
    updateRangeHint();
    paintRange();
    return;
  }
  setDeparture(...[anchorDay,iso].sort());
  closePanel(true);
});
dayGrid.addEventListener('pointerover',e=>{
  if(anchorDay && e.pointerType==='mouse')paintRange(e.target.closest('[data-hs-day]:enabled')?.dataset.hsDay);
});
dayGrid.addEventListener('pointerleave',()=>{if(anchorDay)paintRange();});
dayGrid.addEventListener('focusin',e=>{if(anchorDay)paintRange(e.target.dataset.hsDay);});
oneDay.onclick=()=>closePanel(true);
document.querySelector('#hs-clear').onclick=()=>{setDeparture('');closePanel(true);};
for(const btn of searchForm.querySelectorAll('[data-hs-step]')){
  btn.onclick=()=>{searchState.people+=Number(btn.dataset.hsStep);syncParty();};
}
document.querySelector('#hs-done').onclick=()=>closePanel(true);
syncParty();

function updateTourLink(card,departure) {
  const link=card.querySelector('[data-tour]');
  const params=new URLSearchParams();
  if(activeSearch) {
    params.set('people',activeSearch.people);
    if(departure)params.set('departure',departure);
    if(departure && activeSearch.end!==activeSearch.date) {
      params.set('start',activeSearch.date);
      params.set('end',activeSearch.end);
    }
  }
  link.setAttribute('href','./tours/'+link.dataset.tour+'/'+(params.size?'?'+params:''));
  link.dataset.people=activeSearch?.people||'';
  link.dataset.departure=departure;
  link.dataset.start=params.get('start')||'';
  link.dataset.end=params.get('end')||'';
}

function showCards(filter) {
  const term = activeSearch?.term || '';
  const city = destinations.find(item => item.city && item.keys.includes(destinationKey(term)));
  const words = normalise(city ? city.keys[1] : term).split(' ').filter(word =>
    word && !/^(?:a|an|and|to|from|the|in|at|of|for|via|with|visit|see|explore|china|private|tours?|trips?|itinerar(?:y|ies)|[从從至到与與和])$/.test(word));
  filters.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.filter === filter)));
  let hasKeywordMatch = false;
  offers.forEach((card,i)=>{
    const product = productOf(card);
    const match = (filter==='all' || card.dataset.group===filter) &&
      (city ? card.id.split('-').includes(city.keys[1]) : words.every(word=>matches(word,index[i],card.dataset.days)));
    if(match)hasKeywordMatch=true;
    const departure=firstDeparture(product,activeSearch);
    card.hidden = !match || Boolean(activeSearch && (!eligible(product,activeSearch.people) ||
      (activeSearch.date && !departure)));
    updateTourLink(card,departure);
  });
  const visibleCount = offers.filter(offer => !offer.hidden).length;
  if (offerGrid) {
    offerGrid.hidden = visibleCount === 0;
    offerGrid.dataset.visible = visibleCount;
  }
  searchTerm.textContent = activeSearch ? [term,rangeText(activeSearch.date,activeSearch.end,true),partyLabel(activeSearch.people)].filter(Boolean).join(' · ') : '';
  report.hidden = !activeSearch;
  noResults.hidden = visibleCount !== 0;
  const restricted = !!activeSearch && hasKeywordMatch && !visibleCount;
  const cityPlan = !hasKeywordMatch && city;
  updateCityPlan(cityPlan || null);
  document.querySelector('#hs-empty').hidden = !restricted;
  document.querySelector('#empty-tip').hidden = restricted || !!cityPlan;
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
  if (hant) {
    pane.querySelector('h3').textContent = city.name + '旅行計畫';
    pane.querySelector('p').textContent = '目前還沒有' + city.name + '的每日行程。可以先查詢往返交通，再決定要住幾晚，以及是否順道去附近的城市。';
    return;
  }
  pane.querySelector('h3').textContent = 'Planning a trip to ' + city.name;
  pane.querySelector('p').textContent = 'We haven’t listed a day-by-day route for ' + city.name + ' yet. Start by checking your arrival and departure options, then decide how many nights to stay and which nearby cities to add.';
}

function focusTrips() {
  trips.tabIndex = -1;
  trips.focus({ preventScroll: true });
  trips.scrollIntoView({ block: 'start' });
}

function setFilter(filter) {
  closePanel();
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
  query.focus({preventScroll:true});
  closeSuggestions();
}));

searchForm.addEventListener('submit', event => {
  event.preventDefault();
  closeSuggestions();
  closePanel();
  activeSearch = {...searchState,term:query.value.trim()};
  showCards('all');
  focusTrips();
});

filters.forEach((button) => button.addEventListener('click', () => setFilter(button.dataset.filter)));
document.querySelectorAll('[data-reset-search]').forEach(button => button.addEventListener('click', () => {
  activeSearch = null;
  query.value = '';
  searchState.people = 2;
  syncParty();
  setDeparture('');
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

// Editorial links still open the referenced itinerary without changing the tour list.
const samples = [...document.querySelectorAll('dialog.sample-itinerary')];
function showSample(dialog) {
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
}
for (const dialog of samples) {
  dialog.querySelector('.pick-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => {
    if (location.protocol !== 'about:' && location.hash === '#' + dialog.id) {
      history.replaceState(history.state, '', location.pathname + location.search);
    }
  });
}
function openLinkedItinerary() {
  const linked = samples.find(dialog => '#' + dialog.id === location.hash);
  for (const dialog of samples) if (dialog.open && dialog !== linked) dialog.close();
  if (linked) showSample(linked);
  if (location.hash === '#faq-destinations') document.querySelector('#faq-destinations').open = true;
}
openLinkedItinerary();
window.addEventListener('hashchange', openLinkedItinerary);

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
      const route = samples.find(dialog => '#' + dialog.id === link.hash);
      if (!route) return;
      event.preventDefault();
      panel.close();
      showSample(route);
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
