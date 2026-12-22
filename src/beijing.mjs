import { partyLimit } from './party-limits.mjs';
import { destinations } from './destinations.mjs';
import { attractions } from './attractions.mjs';
import { tours } from './catalog.mjs';
import { adultMYR, departures } from './departures.mjs';

const wording = {
  "zh": {
    "city": "北京",
    "endless": "享受不完的活动",
    "must": "必看景点",
    "prev": "上一组景点",
    "next": "下一组景点",
    "home": "返回首页",
    "date": "任意日期",
    "departure": "行程出发日期",
    "guests": "位参与者",
    "search": "搜索",
    "fewer": "减少人数",
    "more": "增加人数",
    "done": "确定",
    "credit": "图片来源",
    "title": "北京行程",
    "where": "搜索北京行程",
    "empty": "没有符合条件的行程",
    "reset": "查看全部北京行程"
  },
  "hant": {
    "city": "北京",
    "endless": "享受不完的活動",
    "must": "必看景點",
    "prev": "上一組景點",
    "next": "下一組景點",
    "home": "返回首頁",
    "date": "任意日期",
    "departure": "行程出發日期",
    "guests": "位參與者",
    "search": "搜尋",
    "fewer": "減少人數",
    "more": "增加人數",
    "done": "確定",
    "credit": "圖片來源",
    "title": "北京行程",
    "where": "搜尋北京行程",
    "empty": "沒有符合條件的行程",
    "reset": "查看全部北京行程"
  },
  "en": {
    "city": "Beijing",
    "endless": "Endless things to do",
    "must": "Must-see attractions",
    "prev": "Previous attractions",
    "next": "Next attractions",
    "home": "Back to home",
    "date": "Any date",
    "departure": "Tour departure date",
    "guests": "participants",
    "search": "Search",
    "fewer": "Remove a participant",
    "more": "Add a participant",
    "done": "Done",
    "credit": "Photo credits",
    "title": "Beijing tours",
    "where": "Search Beijing tours",
    "empty": "No tours match your search",
    "reset": "Show all Beijing tours"
  }
};

export function beijing(locale, assets, icon, escape, productCard) {
  const t = wording[locale], lang = {zh:0,hant:1,en:2}[locale];
  const thumb = (photo, lazy = true) => `<img src="${assets}/${photo}.jpg" data-photo="${photo}" alt="" decoding="async"${lazy?' loading="lazy"':''}>`;
  const cities = Object.fromEntries(Object.entries(destinations).map(([key,city])=>{
    const name=city.names[lang], local=str=>str.replace(t.city,name);
    return [key,{name,title:local(t.title),where:local(t.where),reset:local(t.reset)}];
  }));
  const cityNotes = locale === 'en' ? {
    beijing: 'Walk the Great Wall, wander the hutongs and go backstage at the opera.',
    xian: 'Meet the Terracotta Warriors and follow the walls of the old capital.',
    shanghai: 'Stroll along the Bund and see the skyline from the Huangpu River.'
  } : {
    beijing: '登長城、逛胡同，走進京劇後臺看演員上妝。',
    xian: '近看兵馬俑的神情，再沿古城牆漫步。',
    shanghai: '漫步外灘，從黃浦江上欣賞兩岸天際線。'
  };
  const city = Object.entries(cities).map(([key,{name}])=>
    '<a class="bj-city" href="#'+key+'">'+thumb(destinations[key].photo)+'<strong>'+name+'</strong><p>'+cityNotes[key]+'</p></a>').join('');
  const credits = `<details class="bj-credits"><summary>${t.credit}</summary>${photoCredits()}</details>`;
  const guide = attractions(locale,assets,icon,escape,credits);
  const browse = `<div class="wrap bj-start" id="discover-beijing">
    <section aria-labelledby="bj-endless"><p class="home-kicker">${locale==='en'?'Explore by city':'探索目的地'}</p><h2 class="bj-section-title" id="bj-endless">${t.endless}</h2><div class="bj-cities">${city}</div></section>
    <section aria-labelledby="bj-must"><p class="home-kicker">${locale==='en'?'City guides':'城市指南'}</p><div class="sg-rail-title"><h2 class="bj-section-title" id="bj-must">${t.must}</h2>${guide.more}</div>
      ${guide.filters}
      <div class="bj-carousel">
        <button type="button" class="bj-prev" aria-label="${t.prev}" hidden>${icon('ChevronDown')}</button>
        <div class="bj-track">${guide.browse}</div>
        <button type="button" class="bj-next" aria-label="${t.next}">${icon('ChevronDown')}</button>
      </div>
    </section>
  </div>`;
  const products = Object.fromEntries(tours.map(product=>{
    const schedule = product.departures || (product.id==='81825942' ? departures : {});
    const dates = Object.entries(schedule).flatMap(([month,days])=>days.map(day=>month+'-'+String(day).padStart(2,'0')));
    return [product.id,{dates,cities:product.city.split('-'),days:product.days,title:product[locale].title,limit:partyLimit(product.id),area:product.city==='beijing'?'single':'multi',
      price:product.adultMYR ?? (product.id==='81825942' ? adultMYR : 0)}];
  }));
  const pop = (key,display,content,attrs='') => `<div class="bj-pop bj-${key}"><button type="button" data-pop="${key}" aria-expanded="false" aria-controls="bj-${key}-options" ${attrs}>${display}${icon('ChevronDown',17)}</button><div id="bj-${key}-options" class="bj-panel" hidden>${content}</div></div>`;
  const data = JSON.stringify({t,products,cities}).replace(/</g,'\\u003c');
  const engines = `<form id="bj-search" role="search" autocomplete="off" hidden>
    <div class="bj-place"><input type="search" name="place" aria-label="${t.where}" placeholder="${t.city}" maxlength="100" enterkeyhint="search"></div>
    ${pop('date',`<span>${t.date}</span>`,`<b>${t.departure}</b><div class="bj-month"><button type="button" aria-label="${['上个月','上個月','Previous month'][lang]}" data-month="-1">${icon('ChevronDown',17)}</button><strong></strong><button type="button" aria-label="${['下个月','下個月','Next month'][lang]}" data-month="1">${icon('ChevronDown',17)}</button></div><div class="bj-week"></div><div class="bj-days"></div><button type="button" class="bj-free" data-date="">${t.date}</button>`)}
    ${pop('party',`${icon('Guests',17)}<span>1 ${locale==='en'?'participant':t.guests}</span><b>1</b>`,`<b>${t.guests.replace(/^位/,'')}</b><div class="bj-step"><button type="button" data-step="-1" aria-label="${t.fewer}">−</button><output>1</output><button type="button" data-step="1" aria-label="${t.more}">+</button></div><button type="button" class="bj-go">${t.done}</button>`)}
    <button class="bj-submit" type="submit" aria-label="${t.search}">${icon('Search',19)}</button>
  </form>`;
  const list=`<section id="bj-guide" aria-labelledby="bj-results" hidden>
    ${Object.keys(cities).map(key=>`<span id="${key}" hidden></span>`).join('')}
    <script id="bj-data" type="application/json">${data}</script>
    <div class="wrap bj-products">
      <a href="#discover-beijing" class="bj-home">${icon('ChevronDown',16)}${t.home}</a>
      <h1 id="bj-results" tabindex="-1">${t.title}</h1>
      <div class="bj-grid">
        ${tours.map(productCard).join('\n        ')}
      </div>
      <div class="bj-empty" hidden><h2 role="status">${t.empty}</h2><button type="button" class="bj-go" data-show-all>${t.reset}</button></div>
    </div>
  </section>`;
  return {browse,engines,list:list+guide.pages};
}

// Original photographs and licenses
function photoCredits(){
  const photos = [
  [
    "Longevity Hill of the Summer Palace",
    "Xiquinho Silva (xiquinhosilva)",
    "https://commons.wikimedia.org/wiki/File:Longevity_Hill_of_the_Summer_Palace.jpg",
    "CC BY 2.0",
    "https://creativecommons.org/licenses/by/2.0/"
  ],
  [
    "招牌片皮鸭",
    "Yunseul1118",
    "https://commons.wikimedia.org/wiki/File:招牌片皮鸭.jpg",
    "CC BY-SA 4.0",
    "https://creativecommons.org/licenses/by-sa/4.0/"
  ],
  [
    "Hall of Supreme Harmony (54449396599)",
    "Xiquinho Silva (xiquinhosilva)",
    "https://commons.wikimedia.org/wiki/File:Hall_of_Supreme_Harmony_(54449396599).jpg",
    "CC BY 2.0",
    "https://creativecommons.org/licenses/by/2.0/"
  ],
  [
    "Temple of Heaven - Hall of Prayer for Good Harvests 01",
    "Xiquinho Silva (xiquinhosilva)",
    "https://commons.wikimedia.org/wiki/File:Temple_of_Heaven_-_Hall_of_Prayer_for_Good_Harvests_01.jpg",
    "CC BY 2.0",
    "https://creativecommons.org/licenses/by/2.0/"
  ],
  [
    "Temple of Heaven - Hall of Prayer for Good Harvests",
    "Xiquinho Silva (xiquinhosilva)",
    "https://commons.wikimedia.org/wiki/File:Temple_of_Heaven_-_Hall_of_Prayer_for_Good_Harvests.jpg",
    "CC BY 2.0",
    "https://creativecommons.org/licenses/by/2.0/"
  ],
  [
    "Hall of Supreme Harmony (54449453903)",
    "Xiquinho Silva (xiquinhosilva)",
    "https://commons.wikimedia.org/wiki/File:Hall_of_Supreme_Harmony_(54449453903).jpg",
    "CC BY 2.0",
    "https://creativecommons.org/licenses/by/2.0/"
  ],
  [
    "Summer Palace in 2026 - 2",
    "Renek78",
    "https://commons.wikimedia.org/wiki/File:Summer_Palace_in_2026_-_2.jpg",
    "CC0 1.0",
    "https://creativecommons.org/publicdomain/zero/1.0/"
  ],
  [
    "2014.08.27.135937 Paiyun Dian Foxiang Ge Summer Palace Beijing",
    "Hermann Luyken",
    "https://commons.wikimedia.org/wiki/File:2014.08.27.135937_Paiyun_Dian_Foxiang_Ge_Summer_Palace_Beijing.jpg",
    "CC0 1.0",
    "https://creativecommons.org/publicdomain/zero/1.0/"
  ]
];
  return photos.map(([title,artist,source,license,url])=>`<p><a href="${source}" target="_blank" rel="noopener noreferrer">${title}</a> · ${artist} · <a href="${url}" target="_blank" rel="noopener noreferrer">${license}</a></p>`).join("");
}
