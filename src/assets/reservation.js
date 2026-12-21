'use strict';
window.initTourReservation = ({allDates, selected, update, inline}) => {
  const root = document.getElementById('reservation');
  if(!root || !allDates.length)return;
  const $ = s=>root.querySelector(s);
  const fields=$('#r-form'), review=$('#r-review'), main=document.getElementById('main');
  const title=$('#r-title'), back=$('#r-back'), date=$('#r-date'), people=$('#r-people');
  const edit=$('#r-edit'), send=$('#r-send'), copy=$('#r-copy'), failure=$('#r-error');
  const {id,days,rate,limit}=root.dataset;
  const lang=document.documentElement.lang==='en'?'en':'hant';
  const t=(en,zh)=>lang==='en'?en:zh;
  const trip=$('.r-summary h2').textContent;
  const pageTitle=document.title, initialTitle=title.textContent;
  const dateText=d=>new Intl.DateTimeFormat(lang==='en'?'en-GB':'zh-Hant',{timeZone:'UTC',year:'numeric',month:'short',day:'numeric'}).format(new Date(d+'T00:00:00Z'));
  const today=()=>new Date(Date.now()+8*3600000).toISOString().slice(0,10);
  const endpoint='/api/reservations';
  const timeout=ms=>typeof AbortSignal!=='undefined'&&typeof AbortSignal.timeout==='function'?AbortSignal.timeout(ms):undefined;
  const canConnect=!inline && /^https?:$/.test(location.protocol);
  let step='edit', live=false, waiting=false, token='', prev='', lastData='', modeChecked=false;
  const show=(el,visible)=>el.hidden=!visible;
  const travelDay=()=>allDates.includes(date.value)&&date.value>today()?date.value:'';
  const qty=()=>people.validity.valid ? Number(people.value) : 0;
  const set=(name,v)=>{
    for(const el of root.querySelectorAll('[data-r-value="'+name+'"]')){
      el.textContent=v||'';
      el.parentElement.hidden=!v;
    }
  };
  const chosen=()=>({
    id,lang,date:travelDay(),people:qty(),name:$('#r-name').value.trim(),
    email:$('#r-email').value.trim(),phone:$('#r-phone').value.trim(),notes:$('#r-notes').value.trim()
  });
  const information=()=>{
    const note=step==='done'
      ? t('Your request is pending confirmation. No payment has been taken. Keep the reference above for your records.','預訂申請待確認，尚未收款。請保留以上申請編號。')
      : live ? t('We’ll save these details when you submit your request. Your dates and final price need confirmation. No payment is due today.','提交後，我們會儲存以上資料以處理預訂申請。班期與最終價格待確認，現階段無需付款。')
      : modeChecked ? t('Preview only. You can copy your details here. Your request has not been sent or saved.','目前為預覽模式，可複製預訂資料。資料尚未送出或儲存。')
      : t('Review your details before submitting. No payment is due today.','請先核對資料，現階段無需付款。');
    root.querySelectorAll('.r-info').forEach(el=>el.textContent=note);
    show(send,live&&step==='review');
    show(copy,step==='done'||(!live&&modeChecked));
    show(edit,step!=='done');
    if(step==='review'&&modeChecked&&!live)title.textContent=t('Booking preview','預訂預覽');
  };
  const checkService=async()=>{
    if(modeChecked && (live || !canConnect))return;
    modeChecked=false;
    information();
    if(canConnect){
      try{
        const r=await fetch(endpoint,{cache:'no-store',signal:timeout(7000)});
        if(r.ok && r.headers.get('content-type')?.includes('application/json'))live=(await r.json()).reservations===true;
      }catch{}
    }
    modeChecked=true;
    information();
  };
  const setPage=next=>{
    step=next;
    show(fields,step==='edit');
    show(review,step!=='edit');
    show($('#r-number'),step==='done');
    show($('#r-status'),step==='done');
    show($('#r-output'),false);
    show(failure,false);
    $('#r-copy-status').textContent='';
    title.textContent=step==='edit'?initialTitle:step==='review'?t('Review your booking','核對預訂資料'):t('Pending confirmation','等待確認');
    information();
    title.focus({preventScroll:true});
    window.scrollTo({top:0,behavior:'instant'});
  };
  function syncLinks(open){
    if(inline) {
      parent.postMessage({type:'beijing-offline-booking',open,people:qty()||selected().party||2},'*');
      return;
    }
    const u=new URL(location.href);
    u.searchParams.delete('booking');
    u.hash=prev;
    back.href=u;
    for(const link of document.querySelectorAll('[data-locale]')){
      const dest=new URL(link.href);
      if(open)dest.searchParams.set('booking','1');
      else dest.searchParams.delete('booking');
      if(open)dest.hash='';
      link.href=dest;
    }
  }
  function refresh(){
    const d=travelDay(), n=qty();
    const last=d?new Date(Date.parse(d+'T00:00:00Z')+(Number(days)-1)*86400000).toISOString().slice(0,10):'';
    const pending=t('Not selected','尚未選擇');
    set('date',d?dateText(d):pending);
    set('return',last?dateText(last):'—');
    set('people',n?(lang==='en'?String(n):n+' 人'):'—');
    $('[data-r-step="-1"]').disabled=n<=1;
    $('[data-r-step="1"]').disabled=n>=Number(limit);
    const known=Number(rate)>0;
    $('#r-price').textContent=known ? 'RM '+Number(rate).toLocaleString('en-US')+t(' per adult',' / 每位成人') : t('Price on request','價格待確認');
    $('#r-terms').textContent=known?t('Estimated rate for two adults sharing a room, including tax.','兩位成人同住一間房的每人參考價，含稅費。'):t('We’ll confirm the price for your dates and group size.','我們將按班期和人數確認費用。');
    if(n)update(d,n);
    syncLinks(true);
  }
  function openPage(push){
    const picked=selected();
    if(!inline && push){
      prev=location.hash;
      const next=new URL(location.href);
      next.searchParams.set('booking','1');
      next.hash='';
      history.pushState({booking:true},'',next);
    }
    const modal=document.getElementById('date-dialog');
    if(modal.open)modal.close();
    main.hidden=true;
    root.hidden=false;
    document.body.classList.add('reservation-open');
    document.title=initialTitle+' | '+trip+' | CHINA TALE';
    let group, month;
    date.replaceChildren(date.options[0]);
    date.setCustomValidity('');
    email.setCustomValidity('');
    for(const d of allDates){
      if(d<=today())continue;
      if(d.slice(0,7)!==month){
        month=d.slice(0,7);
        group=document.createElement('optgroup');
        group.label=new Intl.DateTimeFormat(lang==='en'?'en-GB':'zh-Hant',{month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(d+'T00:00:00Z'));
        date.append(group);
      }
      group.append(new Option(dateText(d),d));
    }
    fields.reset();
    date.value=allDates.includes(picked.departure)?picked.departure:'';
    people.value=Math.min(Number(limit),picked.party||2);
    token='';lastData='';
    refresh();
    setPage('edit');
    checkService();
  }
  function leave(push){
    if(waiting){
      if(!inline&&!push) {
        const url=new URL(location.href);
        url.searchParams.set('booking','1');
        url.hash='';
        history.pushState({booking:true},'',url);
        refresh();
      }
      return;
    }
    if(!inline&&push)history.replaceState({},'',back.href);
    if(!inline&&!push)update(travelDay(),qty()||selected().party||2);
    syncLinks(false);
    root.hidden=true;
    main.hidden=false;
    document.body.classList.remove('reservation-open');
    document.title=pageTitle;
    fields.reset();
    for(const key of ['name','email','phone','notes'])set(key,'');
    lastData='';token='';
    $('#r-output').value='';
    $('#r-number dd').textContent='';
    const target=prev&&document.getElementById(prev.slice(1));
    if(target)target.scrollIntoView({block:'start'});
    else window.scrollTo({top:0,behavior:'instant'});
  }
  for(const link of document.querySelectorAll('.tour-book')){
    link.addEventListener('click',e=>{
      if(!inline&&(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey))return;
      e.preventDefault();
      openPage(true);
    });
  }
  back.addEventListener('click',e=>{e.preventDefault();leave(true);});
  if(!inline)window.addEventListener('popstate',()=>{
    if(new URL(location.href).searchParams.get('booking')==='1'){
      if(root.hidden)openPage(false);
    }else if(!root.hidden)leave(false);
  });
  date.onchange=()=>{date.setCustomValidity('');refresh();};
  people.oninput=refresh;
  root.querySelectorAll('[data-r-step]').forEach(btn=>btn.onclick=()=>{
    people.value=Math.max(1,Math.min(Number(limit),(Number(people.value)||1)+Number(btn.dataset.rStep)));
    refresh();
  });
  const email=$('#r-email');
  email.oninput=()=>email.setCustomValidity('');
  fields.addEventListener('submit',e=>{
    e.preventDefault();
    const data=chosen();
    if(!data.date)date.setCustomValidity(t('Choose a future departure.','請選擇有效的出發日期。'));
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))email.setCustomValidity(t('Enter a valid email address.','請輸入有效的電子郵件地址。'));
    if(!fields.reportValidity())return;
    refresh();
    for(const k of ['name','email','phone','notes'])set(k,data[k]);
    set('tour',trip+' ('+id+')');
    if(JSON.stringify(data)!==lastData){
      lastData=JSON.stringify(data);
      token=Array.from(crypto.getRandomValues(new Uint8Array(16)),x=>x.toString(16).padStart(2,'0')).join('');
    }
    setPage('review');
    if(modeChecked&&!live&&canConnect)checkService();
  });
  edit.onclick=()=>setPage('edit');
  send.onclick=async()=>{
    if(!live||waiting||step!=='review')return;
    waiting=send.disabled=edit.disabled=true;
    const label=send.textContent;
    send.textContent=t('Submitting…','提交中…');
    failure.hidden=true;
    try{
      const r=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json','X-Booking':'1'},body:JSON.stringify({...JSON.parse(lastData),token}),signal:timeout(16000)});
      const result=await r.json();
      if(!r.ok||result.status!=='pending'||result.reference!=='CT-'+token.toUpperCase())throw new Error(result.error||'unavailable');
      $('#r-number dd').textContent=result.reference;
      setPage('done');
    }catch(err){
      failure.textContent=err.message==='date'?t('Please choose another departure.','請改選其他班期。'):err.message==='sign-in'?t('Please sign in to this site to submit your request.','請先登入本站再提交申請。'):t('We couldn’t verify receipt. Retry with the same details to avoid a duplicate.','暫時無法確認收件狀態，請以相同資料重試，以免重複申請。');
      failure.hidden=false;
    }finally{
      waiting=send.disabled=edit.disabled=false;
      send.textContent=label;
    }
  };
  copy.onclick=async()=>{
    const summary=[title.textContent,...[...review.querySelectorAll('.r-list>div:not([hidden])')].map(row=>row.querySelector('dt').textContent+' · '+row.querySelector('dd').textContent)].join('\n');
    const output=$('#r-output');
    try{
      await navigator.clipboard.writeText(summary);
      $('#r-copy-status').textContent=t('Details copied.','已複製預訂資料。');
    }catch{
      output.hidden=false;output.value=summary;output.select();
      $('#r-copy-status').textContent=t('Select and copy the text above.','請複製上方已選取的文字。');
    }
  };
  if(inline?document.documentElement.dataset.booking==='1':new URL(location.href).searchParams.get('booking')==='1')openPage(false);
};
