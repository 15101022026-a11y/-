'use strict';
(() => {
  const $=(s,p=document)=>p.querySelector(s), all=(s,p=document)=>Array.from(p.querySelectorAll(s));
  const shell=$('#sg-shell'), article=$('#sg-article'), directory=$('#beijing-sights');
  const t=JSON.parse($('#sg-labels').textContent);
  const tiles=all('.bj-track [data-sight]');
  const byId=new Map(tiles.map(node=>[node.dataset.sight,node]));
  const search=$('.sg-find input'),viewer=$('#sg-viewer'),editor=$('#sg-review');
  const oldTitle=document.title,inline=location.protocol==='about:', storeKey='china-tale.beijing.sights.v1';
  const normal=s=>s.normalize('NFKD').toLowerCase().replace(/[\s·\p{M}’'-]/gu,'');
  let prefs={},storage=true,category='all',current='',page='',photoIndex=0;
  try{
    const saved=inline ? decodeURIComponent(document.documentElement.dataset.guidePrefs||'') : localStorage.getItem(storeKey);
    const obj=JSON.parse(saved||'{}');
    if(obj && typeof obj==='object' && !Array.isArray(obj))prefs=obj;
  }catch{storage=false;}
  function keep(write=false){
    if(inline)parent.postMessage({type:'beijing-offline-guide',view:page,prefs:encodeURIComponent(JSON.stringify(prefs))},'*');
    else if(write)try{localStorage.setItem(storeKey,JSON.stringify(prefs));}catch{storage=false;}
    $('.sg-session').hidden=storage&&!inline;
  }
  function copyTile(id){
    const tile=byId.get(id).cloneNode(true);
    tile.hidden=false;
    $('img',tile).loading='lazy';
    return tile;
  }
  const rail=$('.bj-track'), more=$('.sight-all');
  const cityFor=target=>/^(all|beijing|xian|shanghai)-sights$/.exec(target)?.[1];
  const inCity=(a,key)=>key==='all'||a.dataset.city===key;
  let city='all';
  function markCity(container,key){
    for(const b of all('[data-guide-city]',container)){
      b.setAttribute('aria-pressed',String(b.dataset.guideCity===key));
    }
  }
  function selectRail(key){
    for(const a of tiles)a.hidden=!inCity(a,key);
    markCity($('.bj-start'),key);
    more.href='#'+key+'-sights';
    more.textContent=t.more+' ('+tiles.filter(a=>!a.hidden).length+')';
    rail.scrollTo({left:0,behavior:'instant'});
    rail.dispatchEvent(new Event('rail-change'));
  }
  for(const button of all('.bj-start [data-guide-city]')){
    button.onclick=()=>selectRail(button.dataset.guideCity);
  }
  const allCards=tiles.map(a=>copyTile(a.dataset.sight));
  $('.sg-directory').replaceChildren(...allCards);
  function filter(){
    const q=normal(search.value);
    let n=0;
    allCards.forEach(a=>{
      const d=a.dataset,like=Boolean(prefs[d.sight]?.saved);
      const selected=category==='all'||category===d.kind||(category==='saved'&&like);
      a.hidden=!inCity(a,city)||!selected||!normal(d.search).includes(q);
      a.classList.toggle('is-saved',like);
      if(!a.hidden)n++;
    });
    for(const b of all('[data-category-id]'))b.setAttribute('aria-pressed',String(b.dataset.categoryId===category));
    const empty=$('.sg-empty');
    empty.hidden=n>0;
    empty.textContent=category==='saved'&&!q?t.empty:t.nothing;
  }
  search.addEventListener('input',filter);
  for(const b of all('[data-category-id]'))b.onclick=()=>{
    category=b.dataset.categoryId;
    if(category==='all')search.value='';
    filter();
  };
  function refresh(){
    const item=prefs[current]||{},save=$('[data-save]',article);
    save.setAttribute('aria-pressed',String(Boolean(item.saved)));
    $('span',save).textContent=item.saved?t.saved:t.save;
    const personal=$('.sg-personal',article);
    personal.hidden=!item.score;
    $('.sg-review-header [data-write] span',article).textContent=item.score?t.edit:t.compose;
    if(item.score){
      $('.sg-mine',personal).textContent='●'.repeat(item.score)+'○'.repeat(5-item.score)+'  '+item.score+' / 5';
      $('p',personal).textContent=item.note;
      $('small',personal).textContent=inline||!storage?t.session:t.privacy;
    }
  }
  function buildPage(id){
    const fragment=document.getElementById('sight-'+id);
    article.replaceChildren(fragment.content.cloneNode(true));
    const hero=$('img',byId.get(id)).cloneNode();
    $('.sg-gallery button',article).prepend(hero);
    for(const img of all('.sg-gallery img',article)){
      img.fetchPriority=img===hero?'high':'auto';
      img.loading='eager';
    }
    $('.sg-related div',article).replaceChildren(...fragment.dataset.related.split(' ').map(copyTile));
    refresh();
  }
  function closeDialogs(){
    for(const d of [viewer,editor])if(d.open)d.close();
  }
  function leave(target){
    if(!page)return;
    closeDialogs();
    shell.hidden=true;
    document.body.classList.remove('sg-mode','bj-mode');
    page=current='';
    document.title=oldTitle;
    keep();
    if(target)document.getElementById(target)?.scrollIntoView({block:'start',behavior:'instant'});
  }
  function switchDirectory(key){
    if(city!==key){city=key;category='all';search.value='';}
    markCity(directory,key);
    $('h1',directory).textContent=t.titles[key];
    for(const b of all('[data-category-id]',directory)){
      const value=b.dataset.categoryId;
      b.hidden=!['all','saved'].includes(value)&&!tiles.some(a=>inCity(a,key)&&a.dataset.kind===value);
    }
  }
  function navigate(target,kind){
    if(!inline && location.hash!=='#'+target){
      const u=new URL(location.href);
      u.searchParams.delete('bj');
      u.hash=target;
      history.pushState(null,'',u);
    }
    visit(target,kind);
  }
  for(const button of all('[data-guide-city]',directory)){
    button.onclick=()=>navigate(button.dataset.guideCity+'-sights','all');
  }
  function visit(target,kind){
    const id=target.startsWith('sight-')?target.slice(6):'';
    if(!cityFor(target)&&!byId.has(id)){leave(target||'discover-beijing');return;}
    document.dispatchEvent(new Event('sg-open'));
    closeDialogs();
    document.body.classList.add('bj-mode','sg-mode');
    page=target;current=id;
    shell.hidden=false;
    article.hidden=!id;directory.hidden=!!id;
    $('.sg-path span').hidden=!id;
    if(id){
      const key=byId.get(id).dataset.city,crumb=$('.sg-path span a');
      crumb.href='#'+key+'-sights';
      crumb.textContent=t.titles[key];
      buildPage(id);
    }else{
      switchDirectory(cityFor(target));
      if(kind){category=kind;search.value='';}
      filter();
    }
    const heading=$('h1',id?article:directory);
    document.title=heading.textContent+' | CHINA TALE';
    window.scrollTo({top:0,behavior:'instant'});
    if(!inline)for(const link of all('[data-locale]'))link.hash=target;
    keep();
  }
  document.addEventListener('bj-open',()=>leave(''));
  document.addEventListener('click',e=>{
    if(e.defaultPrevented||e.altKey||e.metaKey||e.shiftKey||e.ctrlKey)return;
    const a=e.target.closest('a[href^="#"]');
    if(!a)return;
    const target=a.getAttribute('href').slice(1);
    if(page&&a.classList.contains('skip-link')){
      e.preventDefault();$('h1',current?article:directory).focus();return;
    }
    if(!cityFor(target)&&!target.startsWith('sight-')){
      if(inline&&page)leave(target);
      return;
    }
    e.preventDefault();
    navigate(target,a.dataset.kindLink||(a.classList.contains('sight-all')?'all':null));
  });
  if(!inline)window.addEventListener('hashchange',()=>visit(location.hash.slice(1)));

  function slide(n){
    const imgs=all('.sg-gallery img',article),size=imgs.length;
    photoIndex=(n+size)%size;
    const img=imgs[photoIndex].cloneNode();
    img.alt=$('h1',article).textContent;
    $('figure div',viewer).replaceChildren(img);
    const info=$('figcaption',viewer);
    info.replaceChildren();
    const counter=document.createElement('strong');
    counter.textContent=img.alt+'   '+(photoIndex+1)+' / '+size;
    info.append(counter,all('.sg-sources p',article)[photoIndex].cloneNode(true));
  }
  for(const b of all('[data-shift]'))b.onclick=()=>slide(photoIndex+Number(b.dataset.shift));
  viewer.addEventListener('keydown',e=>{
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
      e.preventDefault();slide(photoIndex+(e.key==='ArrowRight'?1:-1));
    }
  });
  let first;
  viewer.addEventListener('touchstart',e=>{first=e.touches.length===1?e.touches[0]:null;},{passive:true});
  viewer.addEventListener('touchend',e=>{
    if(!first)return;
    const dx=first.clientX-e.changedTouches[0].clientX,dy=first.clientY-e.changedTouches[0].clientY;
    if(Math.abs(dx)>48&&Math.abs(dx)>Math.abs(dy)*1.6)slide(photoIndex+Math.sign(dx));
    first=null;
  },{passive:true});
  for(const b of all('[data-sg-close]'))b.onclick=()=>b.closest('dialog').close();
  for(const d of [viewer,editor])d.onclick=e=>{
    if(e.target!==d)return;
    const r=d.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();
  };
  const form=$('form',editor);
  function bubbles(){
    const value=Number(form.elements.score.value);
    all('label',editor).forEach((l,i)=>l.classList.toggle('is-rated',i<value));
    $('output',editor).textContent=value?value+' / 5':'';
  }
  form.onchange=bubbles;
  article.onclick=e=>{
    const b=e.target.closest('button');
    if(!b)return;
    if(b.hasAttribute('data-photo-index')){
      slide(Number(b.dataset.photoIndex));viewer.showModal();
    }else if(b.hasAttribute('data-save')){
      prefs[current]={...prefs[current],saved:!prefs[current]?.saved};
      refresh();keep(true);
    }else if(b.hasAttribute('data-write')){
      const data=prefs[current]||{};
      form.reset();
      $('#sg-rtitle').textContent=(data.score?t.edit:t.compose)+' · '+$('h1',article).textContent;
      form.elements.score.value=data.score||'';
      $('textarea',editor).value=data.note||'';
      $('[data-sg-delete]').hidden=!data.score;
      $('small',editor).textContent=inline||!storage?t.session:t.privacy;
      bubbles();editor.showModal();
    }
  };
  form.addEventListener('submit',e=>{
    e.preventDefault();
    const score=Number(form.elements.score.value);
    if(score<1||score>5)return;
    prefs[current]={...prefs[current],score,note:$('textarea',editor).value.trim()};
    keep(true);refresh();editor.close();
    const section=$('.sg-reviews',article);
    $('[data-write]',section).focus({preventScroll:true});
    section.scrollIntoView({block:'nearest',behavior:'instant'});
  });
  $('[data-sg-delete]').onclick=()=>{
    prefs[current]={saved:Boolean(prefs[current]?.saved)};
    keep(true);refresh();editor.close();
    const section=$('.sg-reviews',article);
    $('[data-write]',section).focus({preventScroll:true});
    section.scrollIntoView({block:'nearest',behavior:'instant'});
  };
  visit(inline?document.documentElement.dataset.guide||'':location.hash.slice(1));
})();

