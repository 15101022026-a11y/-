import { spots, photos } from './sight-library.mjs';
import { sights } from './sights.mjs';

const guides = new Map(spots.map(s=>[s.id,s]));
const operaIds = {square:'tiananmen', opera:'theatre'};
const scope = {
  '81825942': {tiananmen:'outside', olympic:'outside', jingshan:'alternative'},
  '82414139': {tiananmen:'outside', olympic:'outside', jingshan:'alternative', muslim:'optional', goose:'tower'},
  '80618324': {beihai:'alternative', olympic:'outside', citygod:'district', goose:'tower'}
};
const palaceFallback = {'81825942':'jingshan','80618324':'beihai'};

export function itineraryGuide({product,locale,escape,icon,media,u,l,photoButton}) {
  const en=locale==='en';
  const t=en ? {
    more:'View guide', stop:'On this itinerary',read:'Further reading',wiki:'Wikipedia',
    source:'City of Beijing', outside:'Exterior only',alternative:'If the Forbidden City is unavailable',
    tower:'Pagoda exterior', optional:'Optional · free time',district:'Old Town walk',
    images:'Photos',credits:'Photo credits'
  } : {
    more:'查看完整介紹',stop:'本行程看點',read:'延伸閱讀',wiki:'維基百科',source:'北京市政府',
    outside:'場館外觀',alternative:'故宮未能入館時的替代安排',tower:'大雁塔外觀',optional:'自由活動建議',
    district:'街區漫步',images:'照片',credits:'圖片來源與授權'
  };
  const link=(url,name)=>`<a target="_blank" rel="noopener noreferrer" href="${escape(url)}">${escape(name)}</a>`;
  const entries=new Map();
  function normalize(point) {
    if(Array.isArray(point))return point;
    return [...sights[point][locale],null,operaIds[point]||point];
  }
  // A named stop can cover several smaller sights, such as two palace courtyards.
  function card(points) {
    if(!points.length)return '';
    const groups=new Map();
    for(const point of points.map(normalize)){
      const id=point[3];
      if(!id){groups.set(point,[point]);continue;}
      if(!groups.has(id))groups.set(id,[]);
      groups.get(id).push(point);
    }
    if(groups.has('palace')&&palaceFallback[product.id])groups.set(palaceFallback[product.id],[]);
    const either=groups.has('mutianyu')&&groups.has('badaling');
    return `<aside class="sight-card">
      <div class="sight-label">${icon('MapPin',16)}${l.sight}${either?`<small>${l.either}</small>`:''}</div>
      ${Array.from(groups,([id,stops])=>typeof id==='string'?linked(id,stops):local(id)).join('')}
    </aside>`;
  }
  function local([name,intro,picture]){
    return `<div class="sight-detail">
      ${Number.isInteger(picture)?photoButton(picture,'sight-photo',icon('Maximize',16)):''}
      <div><h5>${escape(name)}</h5><p>${escape(intro)}</p></div>
    </div>`;
  }
  function linked(id,stops){
    const guide=guides.get(id);
    if(!guide||!photos[id]?.length)throw Error('Missing itinerary guide '+id+' for '+product.id);
    const [title,intro]=guide[locale],first=!entries.has(id);
    const note=id==='tiananmen'&&scope[product.id]?.[id]==='outside'?(en?'Square perimeter only':'廣場周邊外觀'):(t[scope[product.id]?.[id]]||'');
    if(first)entries.set(id,{title,intro,guide,note,stops:[]});
    entries.get(id).stops.push(...stops);
    // Use the local name where the itinerary only covers part of a district.
    const name=!first||id==='qianmen'||id==='citygod'?stops[0][0]:title;
    const localNames=stops.map(s=>s[0]).filter(n=>n!==name);
    const showNames=localNames.length>1||['summer','jingshan','heaven','olympic','xawall','lake','steel'].includes(id);
    const subtitle=showNames?localNames.join(' · '):'';
    const text=first?intro.split('\n\n')[0]:stops[0][1];
    const nearby=id==='qianmen'?(en?'Nearby on Dashilan':'前門周邊 · 大柵欄'):'';
    const open=`data-guide="${id}" aria-controls="tour-guide" aria-haspopup="dialog"`;
    return `<div class="sight-detail linked-sight" data-stop="${id}">
      <button type="button" class="sight-photo" ${open} aria-label="${escape(t.images+' · '+name)}" tabindex="-1">
        <img loading="lazy" decoding="async" src="${media(photos[id][first?0:1].file)}" alt="">${icon('Maximize',16)}
      </button>
      <div class="stop-copy">
        ${note?`<span class="stop-scope">${escape(note)}</span>`:''}
        <h5>${escape(name)}</h5>
        ${subtitle?`<div class="stop-names">${escape(subtitle)}</div>`:''}
        ${nearby?`<p>${escape(stops[0][1])}</p><div class="stop-names">${nearby}</div>`:''}
        <p>${escape(text)}</p>
        <button type="button" class="stop-more" ${open} aria-label="${escape(t.more+' · '+name)}">${t.more}</button>
      </div>
    </div>`;
  }
  function template([id,{title,intro,guide,note,stops}]){
    const images=photos[id];
    return `<template id="tour-guide-${id}" data-title="${escape(title)}">
      <div class="stop-gallery" role="group" aria-label="${t.images}">
        ${images.map((image,n)=>`<figure${n?' hidden':''}><img src="${media(image.file)}" alt="${escape(title)} · ${n+1}" decoding="async"></figure>`).join('')}
        <button type="button" data-move="-1" aria-label="${u.prev}">${icon('ChevronDown',22)}</button>
        <button type="button" data-move="1" aria-label="${u.next}">${icon('ChevronDown',22)}</button>
        <span aria-live="polite">1 / ${images.length}</span>
      </div>
      <div class="stop-body">
        ${note?`<span class="stop-scope">${escape(note)}</span>`:''}
        ${intro.split('\n\n').map(p=>`<p>${escape(p)}</p>`).join('')}
        ${stops.length&&id!=='qianmen'?`<section class="stop-notes"><h3>${t.stop}</h3>${stops.map(([n,p])=>`<p>${stops.length>1?`<strong>${escape(n)}</strong>`:''}${escape(p)}</p>`).join('')}</section>`:''}
        <div class="stop-reading">${t.read} ${guide.reading.map((url,n)=>link(url,n?t.source:t.wiki)).join(' · ')}</div>
        <details><summary>${t.credits}</summary>${images.map(ph=>`<p>${link(ph.url,ph.title)} · ${escape(ph.author)} · ${link(ph.licenseUrl,ph.license)}</p>`).join('')}</details>
      </div>
    </template>`;
  }
  function dialog(){
    return `<dialog id="tour-guide" aria-labelledby="tour-guide-title">
      <header><h2 id="tour-guide-title"></h2><button type="button" data-dismiss autofocus aria-label="${u.close}">${icon('X',22)}</button></header>
      <div class="stop-scroll"></div>
    </dialog>
    ${Array.from(entries,template).join('\n')}`;
  }
  return {card,dialog};
}
