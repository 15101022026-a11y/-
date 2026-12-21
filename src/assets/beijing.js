'use strict';
(() => {
  const $ = (s,parent=document)=>parent.querySelector(s);
  const all = (s,parent=document)=>Array.from(parent.querySelectorAll(s));
  const {t,products,cities}=JSON.parse($('#bj-data').textContent);
  const guide=$('#bj-guide'),search=$('#bj-search'),field=search.elements.place;
  const cards=all('[data-bj-offer]',guide),empty=$('.bj-empty',guide);
  const lang = document.documentElement.lang, english = lang === 'en', inline = location.protocol==='about:';
  const title = document.title, original = new Map(all('[data-locale]').map(a=>[a,a.getAttribute('href')]));
  const track = $('.bj-track'), prev=$('.bj-prev'), next=$('.bj-next');
  const instant = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fmt = options=>new Intl.DateTimeFormat(lang,{...options,timeZone:'UTC'});
  const shortDate = date=>fmt({month:'short',day:'numeric'}).format(new Date(date));
  const offset = (date,by)=>new Date(Date.parse(date)+by*86400000).toISOString().slice(0,10);
  const today=new Date(Date.now()+8*3600000).toISOString().slice(0,10);
  let city='beijing', dates=[], months=[], cityProducts=[];
  let active=false,page=0;
  const defaults=()=>({q:'',date:'',people:1});
  const isList=key=>Object.hasOwn(cities,key)||/^beijing(?:-(?:palace|wall|summer|gubei|heaven|lake|theatre|steel))?$/.test(key);
  let state = defaults();
  let popup = null;
  const offline = new URLSearchParams(document.documentElement.dataset.bj || '');
  function rail(){
    prev.hidden=track.scrollLeft<=2;
    next.hidden=track.scrollWidth-track.clientWidth-track.scrollLeft<=2;
  }
  function shift(n){
    const visible=all('[data-sight]:not([hidden])',track);
    if(visible.length<2)return;
    const step=visible[1].offsetLeft-visible[0].offsetLeft;
    const count=Math.max(1,Math.round(track.clientWidth/step));
    track.scrollBy({left:n*count*step,behavior:instant?'instant':'smooth'});
  }
  prev.onclick=()=>shift(-1);
  next.onclick=()=>shift(1);
  track.addEventListener('scroll',rail,{passive:true});
  track.addEventListener('rail-change',rail);
  new ResizeObserver(rail).observe(track);
  rail();

  function fromParams(params) {
    const s=defaults();
    s.q=(params.get('q')||'').slice(0,100);
    if(dates.includes(params.get('date')))s.date=params.get('date');
    const people=Number(params.get('people'));
    if(Number.isInteger(people)&&people>=1&&people<=10)s.people=people;
    return s;
  }
  function params(){
    const p = new URLSearchParams(), base=defaults();
    for(const [key,v] of Object.entries(state)){
      if(String(v)!==String(base[key]))p.set(key,v===true?'1':String(v));
    }
    return p;
  }
  function persist(){
    const p=params();
    if(inline){
      p.set('view',active?city:'');
      parent.postMessage({type:'beijing-offline-explore',state:p.toString()},'*');
      return;
    }
    const here=new URL(location.href);
    if(active)here.hash=city;
    if(active||here.searchParams.has('bj')){
      if(active&&p.size)here.searchParams.set('bj',p.toString());
      else here.searchParams.delete('bj');
      if(here.href!==location.href)history.replaceState(history.state,'',here);
    }
    for(const [link,src] of original){
      const url=new URL(src,location.href);
      if(active && p.size)url.searchParams.set('bj',p.toString());
      url.hash=active?city:location.hash;
      link.href=url.href;
    }
  }
  function dismiss(focus=false){
    if(!popup)return;
    const {button,box}=popup;
    popup=null;
    box.hidden=true;
    button.setAttribute('aria-expanded','false');
    if(button===field)field.removeAttribute('aria-activedescendant');
    if(focus)button.focus({preventScroll:true});
  }
  function reveal(button,box){
    dismiss();
    popup={button,box};
    box.hidden=false;
    button.setAttribute('aria-expanded','true');
  }
  function showList(params,key){
    document.dispatchEvent(new Event('bj-open'));
    city=Object.hasOwn(cities,key)?key:'beijing';
    cityProducts=Object.values(products).filter(p=>p.cities.includes(city));
    dates=[...new Set(cityProducts.flatMap(p=>p.dates))].filter(d=>d>today).sort();
    months=[...new Set(dates.map(d=>d.slice(0,7)))];
    state=fromParams(params);
    const labels=cities[city];
    guide.dataset.city=city;
    $('#bj-results').textContent=labels.title;
    field.placeholder=labels.name;
    field.setAttribute('aria-label',labels.where);
    $('[data-show-all]',guide).textContent=labels.reset;
    $('.bj-date [data-pop]').disabled=!months.length;
    active=true;
    document.body.classList.add('bj-mode');
    guide.hidden=search.hidden=false;
    document.title=labels.title+' | CHINA TALE';
    dismiss();
    field.value=state.q;
    render();
    window.scrollTo({top:0,behavior:'instant'});
  }
  function home(target){
    if(!active)return;
    active=false;state=defaults();
    dismiss();
    guide.hidden=search.hidden=true;
    document.body.classList.remove('bj-mode');
    document.title=title;
    persist();
    const dest=document.getElementById(target||'discover-beijing');
    dest?.scrollIntoView({block:'start',behavior:'instant'});
    rail();
  }
  function follow(){
    const key=location.hash.slice(1);
    if(!isList(key)){home(key);return;}
    showList(new URLSearchParams(new URL(location.href).searchParams.get('bj')||''),key);
  }
  document.addEventListener('click',e=>{
    if(e.defaultPrevented || e.altKey||e.metaKey||e.ctrlKey||e.shiftKey)return;
    const link=e.target.closest('a[href]');
    if(!link)return;
    if(inline && link.dataset.bjProduct){
      e.preventDefault();
      parent.postMessage({type:'beijing-offline-tour',id:link.dataset.bjProduct,explore:true,people:state.people,date:state.date},'*');
      return;
    }
    if(!link.getAttribute('href').startsWith('#'))return;
    const target=link.getAttribute('href').slice(1);
    if(isList(target)){
      e.preventDefault();
      if(!inline && location.hash!=='#'+target)history.pushState(null,'','#'+target);
      showList(new URLSearchParams(),target);
    }else if(active && link.classList.contains('skip-link')){
      e.preventDefault();$('#bj-results').focus();
    }else if(active && inline)home(target);
  });
  if(!inline)window.addEventListener('hashchange',follow);

  const normal=s=>s.normalize('NFKD').toLowerCase().replace(/[\s·\p{M}’'-]/gu,'');
  function render(){
    $('.bj-date [data-pop] span').textContent=!months.length?(english?'Dates on request':'班期待確認'):state.date?shortDate(state.date):t.date;
    $('.bj-date [data-pop]').title=t.departure+(state.date?' '+state.date:'');
    $('.bj-party [data-pop] b').textContent=state.people;
    $('.bj-party [data-pop] span').textContent=state.people+' '+(english&&state.people===1?'participant':t.guests);
    const words=state.q.trim().split(/\s+/).map(normal).filter(Boolean);
    const filters=params().toString();
    let count=0;
    for(const card of cards){
      const link=$('[data-bj-product]',card),id=link.dataset.bjProduct,product=products[id];
      const content=normal([...product.cities.map(key=>cities[key].name),card.textContent,card.dataset.keywords].join(' '));
      card.hidden=!product.cities.includes(city) || state.people>product.limit || (state.date!=='' && !product.dates.includes(state.date)) ||
        !words.every(word=>content.includes(word));
      if(!card.hidden)count++;
      const query=new URLSearchParams({from:city,people:String(state.people)});
      if(state.date)query.set('departure',state.date);
      if(filters)query.set('bj',filters);
      link.setAttribute('href','./tours/'+id+'/?'+query);
    }
    empty.hidden=count>0;
    $('.bj-grid',guide).hidden=!count;
    persist();
  }
  field.oninput=()=>{state.q=field.value;render();};
  search.onsubmit=e=>{e.preventDefault();dismiss();state.q=field.value;render();};
  $('[data-show-all]',guide).onclick=()=>{state=defaults();field.value='';render();};
  const weekday=fmt({weekday:'narrow'});
  $('.bj-week').replaceChildren(...Array.from({length:7},(_,i)=>{
    const span=document.createElement('span');
    span.textContent=weekday.format(Date.UTC(2024,0,1+i));
    return span;
  }));
  function calendar(){
    const month=months[page], first=new Date(month+'-01T00:00:00Z');
    $('.bj-month strong').textContent=fmt({year:'numeric',month:'long'}).format(first);
    $('[data-month="-1"]').disabled=page===0;
    $('[data-month="1"]').disabled=page===months.length-1;
    const host=$('.bj-days');
    host.replaceChildren();
    const available=new Set(cityProducts.filter(p=>state.people<=p.limit).flatMap(p=>p.dates).filter(d=>d>today));
    for(let day=1;day<=31;day++){
      const date=offset(month+'-01',day-1);
      if(!date.startsWith(month))break;
      const b=document.createElement('button');
      b.type='button';b.textContent=day;b.dataset.date=date;
      b.setAttribute('aria-label',date);
      b.setAttribute('aria-pressed',date===state.date);
      b.disabled=!available.has(date);
      if(day===1)b.style.gridColumnStart=(first.getUTCDay()+6)%7+1;
      host.append(b);
    }
  }
  for(const b of all('[data-month]'))b.onclick=()=>{page+=Number(b.dataset.month);calendar();};
  $('#bj-date-options').addEventListener('click',e=>{
    const b=e.target.closest('[data-date]');
    if(!b||b.disabled)return;
    state.date=b.dataset.date;dismiss(true);render();
  });
  function party(){
    $('.bj-step output').textContent=state.people;
    $('[data-step="-1"]').disabled=state.people<=1;
    $('[data-step="1"]').disabled=state.people>=10;
  }
  for(const b of all('[data-step]'))b.onclick=()=>{state.people+=Number(b.dataset.step);party();render();};
  $('#bj-party-options .bj-go').onclick=()=>dismiss(true);
  for(const button of all('[data-pop]')){
    button.addEventListener('click',()=>{
      if(popup?.button===button){dismiss();return;}
      const box=document.getElementById(button.getAttribute('aria-controls'));
      if(button.dataset.pop==='date'){
        page=Math.max(0,months.indexOf(state.date.slice(0,7)));calendar();
      }else if(button.dataset.pop==='party')party();
      reveal(button,box);
    });
  }
  for(const name of ['click','focusin'])document.addEventListener(name,e=>{
    if(popup&&!popup.button.contains(e.target)&&!popup.box.contains(e.target))dismiss();
  });
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&popup){e.preventDefault();dismiss(true);}
  });
  document.addEventListener('sg-open',()=>home('beijing-sights'));
  if(!inline)follow();
  else if(isList(offline.get('view')))showList(offline,offline.get('view'));
})();
