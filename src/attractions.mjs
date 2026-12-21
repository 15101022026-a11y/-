import { readFileSync } from 'node:fs';
import { spots, photos } from './sight-library.mjs';
import beijingFares from './admissions.mjs';
import { destinations } from './destinations.mjs';

const read = name=>JSON.parse(readFileSync(new URL(name, import.meta.url),'utf8'));
const fares = {...beijingFares, ...read('city-fares.json')};
const groups = Object.keys(destinations).map(key=>spots.filter(s=>s.city===key));
// Cycle through the cities while preserving the order of each local guide.
const featured = Array.from({length:Math.max(...groups.map(group=>group.length))},
  (_,n)=>groups.map(group=>group[n]).filter(Boolean)).flat();
const districts = {
  lintong:['临潼区','臨潼區','Lintong'],beilin:['碑林区','碑林區','Beilin'],
  oldtown:['古城区','古城區','Old City'],yanta:['雁塔区','雁塔區','Yanta'],lianhu:['莲湖区','蓮湖區','Lianhu'],
  huangpu:['黄浦区','黃浦區','Huangpu'],pudong:['浦东新区','浦東新區','Pudong'],
  putuo:['普陀区','普陀區','Putuo'],qingpu:['青浦区','青浦區','Qingpu'],
  dong:['东城区','東城區','Dongcheng'],xi:['西城区','西城區','Xicheng'],
  axis:['北京中轴线','北京中軸線','Beijing Central Axis'],haidian:['海淀区','海淀區','Haidian'],
  huairou:['怀柔区','懷柔區','Huairou'],miyun:['密云区','密雲區','Miyun'],
  changping:['昌平区','昌平區','Changping'],chao:['朝阳区','朝陽區','Chaoyang'],
  tongzhou:['通州区','通州區','Tongzhou'],shijingshan:['石景山区','石景山區','Shijingshan'],
  fengtai:['丰台区','豐臺區','Fengtai'],yanqing:['延庆区','延慶區','Yanqing']
};
const themes = {
  history:['历史古迹','歷史古蹟','Historic landmarks'], garden:['园林与自然','園林與自然','Parks & gardens'],
  wall:['长城','長城','Great Wall'],street:['特色街区','特色街區','Neighbourhoods'],
  museum:['博物馆','博物館','Museums'],arts:['文化艺术','文化藝術','Arts & culture'],
  modern:['城市地标','城市地標','City landmarks'],family:['亲子出游','親子出遊','Family attractions']
};
const mapNames={
  army:'秦始皇帝陵博物院兵马俑博物馆',bell:'西安钟楼',xawall:'西安城墙永宁门',goose:'大慈恩寺',
  shaanxi:'陕西历史博物馆本馆',xadrum:'西安鼓楼',pagoda:'西安博物院',muslim:'北院门',
  pudong:'陆家嘴滨江大道',citygod:'上海城隍庙',shmuseum:'上海博物馆人民广场馆',shtower:'上海之巅观光厅',
  gong:'恭王府博物馆',lake:'什刹海风景区',drum:'北京鼓楼',qianmen:'前门大街',cctv:'国贸商城',lugou:'卢沟桥',botanic:'国家植物园北园',guozijian:'孔庙和国子监博物馆',ncpa:'国家大剧院',ditan:'地坛公园'};
const text={
  zh:{title:'北京必看景点',more:'查看全部',all:'全部',home:'返回首页',save:'保存',saved:'已保存',review:'点评',notes:'我的点评',edit:'编辑点评',delete:'删除点评',submit:'保存点评',cancel:'取消',rating:'你的评分',memo:'哪个细节让你印象最深？',privacy:'点评仅保存在当前浏览器中，不会公开发布。',session:'当前只能在本次浏览中保存。',photos:'照片',prev:'上一张',next:'下一张',close:'关闭',about:'景点介绍',route:'推荐走法',tips:'参观提示',info:'游览信息',time:'建议游览',map:'查看地图',related:'你可能还喜欢',hours:'小时',day:'1 天',credit:'图片来源与许可',empty:'还没有保存的景点',nothing:'没有找到匹配的景点',search:'搜索景点或城区',back:'必看景点',guide:'北京官方旅游指南',view:'查看照片',wait:'开放与预约',notice:'开放时间和预约要求可能随季节、展览或活动调整，出发前请查看场馆公告。'},
  hant:{title:'北京必看景點',more:'查看全部',all:'全部',home:'返回首頁',save:'儲存',saved:'已儲存',review:'點評',notes:'我的點評',edit:'編輯點評',delete:'刪除點評',submit:'儲存點評',cancel:'取消',rating:'你的評分',memo:'哪個細節讓你印象最深？',privacy:'點評僅儲存在目前的瀏覽器中，不會公開發佈。',session:'目前只能在本次瀏覽中儲存。',photos:'照片',prev:'上一張',next:'下一張',close:'關閉',about:'景點介紹',route:'推薦走法',tips:'參觀提示',info:'遊覽資訊',time:'建議遊覽',map:'查看地圖',related:'你可能還喜歡',hours:'小時',day:'1 天',credit:'圖片來源與授權',empty:'還沒有儲存的景點',nothing:'沒有找到符合的景點',search:'搜尋景點或城區',back:'必看景點',guide:'北京官方旅遊指南',view:'查看照片',wait:'開放與預約',notice:'開放時間和預約要求可能隨季節、展覽或活動調整，出發前請查看場館公告。'},
  en:{title:'Must-see sights in Beijing',more:'See all',all:'All',home:'Back to home',save:'Save',saved:'Saved',review:'Review',notes:'My review',edit:'Edit review',delete:'Delete review',submit:'Save review',cancel:'Cancel',rating:'Your rating',memo:'What stood out to you?',privacy:'Your review stays in this browser. It is private.',session:'Changes are only available for this visit.',photos:'Photos',prev:'Previous photo',next:'Next photo',close:'Close',about:'About',route:'Suggested walk',tips:'Visitor tips',info:'Plan your visit',time:'Allow',map:'View map',related:'You might also like',hours:'hours',day:'1 day',credit:'Photo credits and licences',empty:'No places saved yet',nothing:'No matching places',search:'Search sights or districts',back:'Top attractions',guide:'Official Beijing travel guide',view:'View photo',wait:'Opening times & reservations',notice:'Hours and booking arrangements can change with the season, exhibitions or events. Check the venue’s announcement before visiting.'}
};
const art = {
  heart:'<path d="M12 21 3.8 13C-2 6.5 5.7 -1.5 12 5.7 18.3 -1.5 26 6.5 20.2 13Z"/>',
  book:'<path d="M12 6C9 4 5 4 2 5v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1Zm0 0v14"/>',
  pencil:'<path d="m4 16-1 5 5-1L21 7l-4-4Z"/><path d="m14 6 4 4M4 16l4 4"/>',
  pictures:'<rect x="6" y="4" width="15" height="13" rx="1.5"/><path d="M3 8v12h14M7 15l5-5 3 3 2-2 4 4"/><circle cx="16" cy="8" r="1"/>'
};
function glyph(name) {
  return `<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${art[name]}</svg>`;
}
export function attractions(locale, assets, icon, esc, credits = '') {
  const i={zh:0,hant:1,en:2}[locale];
  const t={...text[locale],...[
    {reviews:'景点评价',noReviews:'暂无公开评价',compose:'写下评价',notes:'我的草稿',edit:'编辑草稿',delete:'删除草稿',submit:'保存草稿',privacy:'草稿只保存在此浏览器中，不会公开发布。',reading:'延伸阅读',wiki:'维基百科',beijing:'北京市政府'},
    {reviews:'景點評價',noReviews:'暫無公開評價',compose:'寫下評價',notes:'我的草稿',edit:'編輯草稿',delete:'刪除草稿',submit:'儲存草稿',privacy:'草稿只會儲存在這個瀏覽器中，不會公開發佈。',reading:'延伸閱讀',wiki:'維基百科',beijing:'北京市政府'},
    {reviews:'Visitor reviews',noReviews:'No public reviews yet',compose:'Write a review',notes:'My draft',edit:'Edit draft',delete:'Delete draft',submit:'Save draft',privacy:'Your draft stays in this browser. It is not published.',reading:'Further reading',wiki:'Wikipedia',beijing:'City of Beijing'}
  ][i]};
  const duration=s=>s.hours==='1d'?t.day:s.hours+' '+t.hours;
  const url=s=>'#sight-'+s.id;
  const photo=(s,n)=>`<img alt="" src="${assets}/${photos[s.id][n].file}" data-sight-image="${s.id}-${n}" loading="lazy" decoding="async">`;
  const choose = labels => labels[i];
  const free = choose(['免费','免費','Free']);
  const variable = choose(['按场次定价','按場次定價','Varies by show']);
  const money = n => (i===2 ? 'CN¥' : '¥') + n;
  const amount = (n,from=false) => {
    if(n===0) return free;
    if(n===null) return variable;
    if(!from) return money(n);
    return i===2 ? 'From '+money(n) : money(n)+' 起';
  };
  function summary(fare) {
    const values = fare.perSite ? fare.rows.flatMap(row=>row.slice(1)) : fare.rows[0].slice(1);
    const price = values.length===1 ? amount(values[0],fare.from)
      : money(Math.min(...values))+'–'+Math.max(...values);
    if(fare.perSite) return choose(['单景点','單景點','Per site'])+' '+price;
    return fare.prefix ? choose(fare.prefix)+' '+price : price;
  }
  function admission(fare) {
    const {rows,periods,source,note}=fare;
    const fixed=rows[0][1];
    const heading=fare===fares.citygod ? choose(['成人参考价','成人參考價','Estimated admission']) : fixed===0 ? choose(['门票','門票','Admission'])
      : fixed===null ? choose(['演出票价','演出票價','Tickets'])
      : choose(['成人门市价','成人門市價','Adult admission']);
    const label=choose(fare.link || (fixed===0 ? ['参观指南','參觀指南','Visitor guide'] : ['票价来源','票價來源','Ticket info']));
    const head=periods ? `<thead><tr><th scope="col">${choose(['票种','票種','Ticket'])}</th>
      ${periods.map(p=>`<th scope="col">${choose(p)}</th>`).join('')}</tr></thead>` : '';
    return `<section class="sg-fare" aria-labelledby="sg-fare-title">
      <div><h2 id="sg-fare-title">${heading}</h2>${link(source,label)}</div>
      <table aria-labelledby="sg-fare-title">${head}<tbody>
        ${rows.map(([type,...prices],r)=>`<tr><th scope="row">${esc(choose(type))}</th>${prices.map(n=>`<td>${amount(n,r===0 && fare.from)}</td>`).join('')}</tr>`).join('')}
      </tbody></table>
      ${note ? `<p>${esc(choose(note))}</p>` : ''}
    </section>`;
  }
  const labels={all:choose(['全部城市','全部城市','All cities'])};
  const titles={all:choose(['必看景点','必看景點','Must-see attractions'])};
  for(const [key,city] of Object.entries(destinations)){
    labels[key]=choose(city.names);
    titles[key]=t.title.replace(choose(destinations.beijing.names),labels[key]);
  }
  const filters='<div class="sg-cities" role="group" aria-label="'+labels.all+'">'+
    Object.entries(labels).map(([key,label])=>'<button type="button" data-guide-city="'+key+'" aria-pressed="'+(key==='all')+'">'+label+'</button>').join('')+'</div>';
  const entry=s=>`<a class="bj-spot" href="${url(s)}" data-sight="${s.id}" data-city="${s.city}" data-kind="${s.theme}" data-search="${esc([s.zh[0],s.hant[0],s.en[0],...districts[s.district],...destinations[s.city].names].join(' '))}">${photo(s,0)}<strong>${esc(s[locale][0])}</strong><span>${labels[s.city]} · ${themes[s.theme][i]}</span><b class="sg-cost">${esc(summary(fares[s.id]))}</b></a>`;
  const browse=featured.map(entry).join('\n');
  const more=`<a class="sight-all" href="#all-sights">${t.more} (${spots.length})</a>`;
  const menu=`<a href="#all-sights">${titles.all}</a>`+featured.slice(0,8).map(s=>`<a href="${url(s)}">${s[locale][0]}</a>`).join('');
  const link=(href,copy)=>`<a href="${esc(href)}" target="_blank" rel="noopener noreferrer">${esc(copy)}</a>`;
  function guide(s){
    const [name,intro,walk,tip]=s[locale];
    const map='https://uri.amap.com/search?keyword='+encodeURIComponent(mapNames[s.id]||s.zh[0])+'&city='+destinations[s.city].map;
    return `<template id="sight-${s.id}" data-related="${s.related.join(' ')}">
      <div class="sg-title">
        <h1 tabindex="-1">${esc(name)}</h1>
        <div class="sg-tools">
          <button type="button" data-save aria-pressed="false">${glyph('heart')}<span>${t.save}</span></button>
          <button type="button" data-write aria-haspopup="dialog">${glyph('pencil')}${t.review}</button>
        </div>
      </div>
      <div class="sg-byline"><span>${icon('MapPin',17)}${labels[s.city]} · ${districts[s.district][i]}</span>
        <a href="#${s.city}-sights" data-kind-link="${s.theme}">${themes[s.theme][i]}</a>
        <span>${icon('Clock3',17)}${t.time} ${duration(s)}</span>
      </div>
      <div class="sg-gallery" role="group" aria-label="${t.photos}">
        ${photos[s.id].map((ph,n)=>`<button type="button" data-photo-index="${n}" aria-label="${esc(name)} · ${t.view} ${n+1}" aria-haspopup="dialog">${n?photo(s,n):''}${n?'':`<span>${glyph('pictures')}${photos[s.id].length}</span>`}</button>`).join('')}
      </div>
      <div class="sg-lower">
        <div class="sg-prose">
          <section class="sg-about">
            <h2>${t.about}</h2>
            ${intro.split('\n\n').map(part=>'<p>'+esc(part)+'</p>').join('')}
            <div class="sg-reading">${glyph('book')}<span>${t.reading}</span>
              ${s.reading.map((url,n)=>link(url,n?t.beijing:t.wiki)).join('')}
            </div>
          </section>
          <section><h2>${t.route}</h2><p>${esc(walk)}</p></section>
          <details class="sg-tips" open><summary>${t.tips} ${icon('ChevronDown',19)}</summary><p>${esc(tip)}</p></details>
        </div>
        ${admission(fares[s.id])}
        <aside>
          <section class="sg-info"><h2>${t.info}</h2>
            <p>${t.time} <strong>${duration(s)}</strong></p>
            <a class="sg-green" href="${esc(map)}" target="_blank" rel="noopener noreferrer">${icon('MapPin',18)}${t.map}</a>
          </section>
          <details><summary>${t.wait} ${icon('ChevronDown',19)}</summary><p>${t.notice}</p>${s.city==='beijing'?link('https://english.beijing.gov.cn/specials/ticketing/',t.guide):link(fares[s.id].source,choose(['参观信息','參觀資訊','Visitor information']))}</details>
        </aside>
      </div>
      <section class="sg-reviews" aria-labelledby="sg-reviews-title">
        <div class="sg-review-header">
          <div>
            <h2 id="sg-reviews-title">${t.reviews}</h2>
            <p>${t.noReviews}</p>
          </div>
          <button type="button" data-write aria-haspopup="dialog">${glyph('pencil')}<span>${t.compose}</span></button>
        </div>
        <div class="sg-personal" hidden>
          <strong>${t.notes}</strong>
          <div class="sg-mine"></div><p></p>
          <small>${t.privacy}</small>
        </div>
      </section>
      <section class="sg-related"><h2>${t.related}</h2><div></div></section>
      <details class="sg-sources"><summary>${t.credit} ${icon('ChevronDown',17)}</summary>
        ${photos[s.id].map(ph=>`<p>${link(ph.url,ph.title)} · ${esc(ph.author)} · ${link(ph.licenseUrl,ph.license)}</p>`).join('')}
      </details>
    </template>`;
  }
  const close=`<button type="button" data-sg-close aria-label="${t.close}">${icon('X',22)}</button>`;
  const pages=`<div id="sg-shell" hidden class="wrap">
    <script type="application/json" id="sg-labels">${JSON.stringify({...t,titles}).replace(/</g,'\\u003c')}</script>
    <nav class="sg-path" aria-label="${titles.all}"><a href="#discover-beijing">${t.home}</a><span>${icon('ChevronDown',15)}<a href="#beijing-sights">${t.title}</a></span></nav>
    ${Object.keys(labels).filter(k=>k!=='beijing').map(k=>`<span id="${k}-sights" hidden></span>`).join('')}
    <section id="beijing-sights" hidden>
      <div class="sg-title"><h1 tabindex="-1">${t.title}</h1>
        <label class="sg-find">${icon('Search',18)}<input type="search" aria-label="${t.search}" placeholder="${t.search}" maxlength="80"></label>
      </div>
      ${filters}
      <div class="sg-filters"><button type="button" data-category-id="all">${t.all}</button>
        ${Object.entries(themes).map(([key,names])=>`<button type="button" data-category-id="${key}">${names[i]}</button>`).join('')}
        <button type="button" data-category-id="saved">${glyph('heart')} ${t.saved}</button>
      </div>
      <div class="sg-directory"></div><p role="status" class="sg-empty" hidden></p>
      ${credits}
    </section>
    <article id="sg-article" hidden></article>
    ${spots.map(guide).join('\n')}
    <dialog id="sg-viewer" aria-label="${t.photos}">${close}
      <button type="button" data-shift="-1" aria-label="${t.prev}">${icon('ChevronDown',26)}</button>
      <figure><div></div><figcaption aria-live="polite"></figcaption></figure>
      <button type="button" data-shift="1" aria-label="${t.next}">${icon('ChevronDown',26)}</button>
    </dialog>
    <dialog id="sg-review" aria-labelledby="sg-rtitle">
      <form method="dialog">${close}<h2 id="sg-rtitle">${t.review}</h2>
        <fieldset><legend>${t.rating}</legend>
          ${[1,2,3,4,5].map(n=>`<label><input type="radio" name="score" required value="${n}" aria-label="${n} / 5"><span></span></label>`).join('')}<output></output>
        </fieldset>
        <textarea rows="5" maxlength="1000" aria-label="${t.memo}" placeholder="${t.memo}"></textarea>
        <small>${t.privacy}</small>
        <div><button type="button" data-sg-delete>${t.delete}</button><button type="button" data-sg-close>${t.cancel}</button><button class="sg-green" type="submit">${t.submit}</button></div>
      </form>
    </dialog>
    <p class="sg-session" role="status" hidden>${t.session}</p>
  </div>`;
  return {browse,more,menu,pages,filters};
}

