'use strict';
(() => {
  const one = selector => document.querySelector(selector);
  const all = selector => [...document.querySelectorAll(selector)];
  const days = all('.tour-day > details');
  const toggle = one('#all-days');
  const route = one('#route-dialog');
  const photos = one('#photo-dialog');
  const frames = all('.light-stage figure');
  const cover = one('.cover-frame img');
  const bar = one('.trip-bar');
  const anchors = all('.trip-bar nav a');
  const sections = anchors.map(link => one(link.hash));
  let slide = 0;
  let pending = false;

  function showSlide(index) {
    slide = (index + frames.length) % frames.length;
    frames.forEach((frame,i) => frame.hidden = i !== slide);
    one('#light-count').textContent = (slide + 1) + ' / ' + frames.length;
  }
  for (const button of all('[data-open-photo]')) {
    button.addEventListener('click', () => {
      showSlide(Number(button.dataset.openPhoto));
      photos.showModal();
    });
  }
  for (const button of all('[data-step]')) {
    button.addEventListener('click', () => showSlide(slide + Number(button.dataset.step)));
  }
  photos.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') showSlide(slide - 1);
    if (e.key === 'ArrowRight') showSlide(slide + 1);
  });
  function swipe(target, move) {
    let start;
    target.addEventListener('touchstart', e => {
      start = e.touches.length === 1 ? e.touches[0] : null;
    }, {passive:true});
    target.addEventListener('touchend', e => {
      if (!start) return;
      const dx = start.clientX - e.changedTouches[0].clientX;
      const dy = start.clientY - e.changedTouches[0].clientY;
      if (Math.abs(dx) > 45 && Math.abs(dx) > 1.3 * Math.abs(dy)) move(Math.sign(dx));
      start = null;
    }, {passive:true});
  }
  swipe(cover, amount => {
    if (cover.parentElement.classList.contains('video-button')) {
      showSlide(amount > 0 ? 0 : frames.length - 1);
      photos.showModal();
      return;
    }
    const next = (Number(cover.parentElement.dataset.openPhoto) + amount + frames.length) % frames.length;
    const image = frames[next].querySelector('img');
    cover.className = image.className;
    cover.alt = image.alt;
    cover.src = image.src;
    cover.parentElement.dataset.openPhoto = next;
    cover.parentElement.setAttribute('aria-label',image.alt);
  });
  swipe(one('.light-stage'), amount => showSlide(slide + amount));

  // Keep movies outside the still-photo sequence so swiping never starts a download.
  const movie = one('#video-dialog');
  if (movie) {
    const video = movie.querySelector('video');
    const error = movie.querySelector('.video-error');
    function play() {
      error.hidden = true;
      video.play().catch(reason => {
        // Native controls remain available if this browser requires a second tap.
        if (movie.open && reason.name !== 'AbortError' && reason.name !== 'NotAllowedError') error.hidden = false;
      });
    }
    one('.video-button').addEventListener('click', () => {
      movie.showModal();
      play();
    });
    video.addEventListener('error', () => { if (movie.open) error.hidden = false; });
    movie.querySelector('[data-retry]').addEventListener('click', () => {
      video.load();
      play();
    });
    movie.addEventListener('close', () => {
      video.pause();
      video.load();
    });
    window.addEventListener('pagehide', () => video.pause());
  }
  const guide=one('#tour-guide');
  const guideBody=guide.querySelector('.stop-scroll');
  let currentPhoto=0;
  function nextPhoto(direction){
    const gallery=guideBody.querySelector('.stop-gallery');
    if(!gallery)return;
    const pictures=gallery.querySelectorAll('figure');
    currentPhoto=(currentPhoto+direction+pictures.length)%pictures.length;
    pictures.forEach((photo,i)=>photo.hidden=i!==currentPhoto);
    gallery.querySelector('span').textContent=(currentPhoto+1)+' / '+pictures.length;
  }
  for(const button of all('#trip-days [data-guide]')){
    button.addEventListener('click',()=>{
      const content=document.getElementById('tour-guide-'+button.dataset.guide);
      one('#tour-guide-title').textContent=content.dataset.title;
      guideBody.replaceChildren(content.content.cloneNode(true));
      currentPhoto=0;
      guide.showModal();
      guideBody.scrollTop=0;
    });
  }
  guideBody.addEventListener('click',e=>{
    const button=e.target.closest('[data-move]');
    if(button)nextPhoto(Number(button.dataset.move));
  });
  guide.addEventListener('keydown',e=>{
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
      e.preventDefault();nextPhoto(e.key==='ArrowLeft'?-1:1);
    }
  });
  swipe(guideBody,nextPhoto);
  guide.addEventListener('close',()=>guideBody.replaceChildren());
  for (const dialog of [route,photos,movie,guide].filter(Boolean)) {
    dialog.querySelector('[data-dismiss]').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', e => {
      if (e.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) dialog.close();
    });
  }
  all('.route-button').forEach(button => button.addEventListener('click', () => route.showModal()));

  function syncToggle() {
    const expanded = days.every(day => day.open);
    toggle.querySelector('span').textContent = expanded ? toggle.dataset.collapse : toggle.dataset.expand;
    toggle.classList.toggle('expanded', expanded);
  }
  toggle.hidden = false;
  toggle.addEventListener('click', () => {
    const open = !days.every(day => day.open);
    days.forEach(day => day.open = open);
    syncToggle();
  });
  days.forEach(day => day.addEventListener('toggle', () => { syncToggle(); schedule(); }));

  function revealDay(hash) {
    const detail = days.find(day => '#' + day.id === hash);
    if (!detail) return;
    detail.open = true;
    detail.querySelector('summary').focus({preventScroll:true});
    detail.scrollIntoView({block:'start'});
  }
  for (const link of all('[data-day-link]')) {
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (route.open) route.close();
      if (location.protocol !== 'about:' && location.hash !== link.hash) location.hash = link.hash;
      else revealDay(link.hash);
    });
  }
  window.addEventListener('hashchange', () => revealDay(location.hash));

  // Track the section crossing the pinned navigation. Short sections may share the bottom viewport.
  let selected = location.hash;
  for (const item of all('.trip-section .faq-list details')) {
    item.addEventListener('toggle', () => {
      if (item.open && matchMedia('(max-width: 780px)').matches) {
        selected = '#notes';
        item.scrollIntoView({block:'nearest'});
      }
      schedule();
    });
  }
  anchors.forEach(link => link.addEventListener('click', () => { selected = link.hash; schedule(); }));
  function track() {
    pending = false;
    const top = bar.offsetHeight + 48;
    const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3;
    let active = 0;
    sections.forEach((section,i) => {
      if (section.getBoundingClientRect().top <= top) active = i;
    });
    const chosen = sections.findIndex(section => '#' + section.id === selected);
    if (chosen >= 0 && sections[chosen].getBoundingClientRect().top <= window.innerHeight * .55 &&
        sections[chosen].getBoundingClientRect().bottom > top) active = chosen;
    if (atEnd) {
      active = chosen >= active ? chosen : sections.length - 1;
    }
    anchors.forEach((link,i) => {
      if (i === active) {
        if (link.hasAttribute('aria-current')) return;
        link.setAttribute('aria-current','location');
        const nav = link.parentElement;
        if (nav.scrollWidth > nav.clientWidth) nav.scrollLeft = link.offsetLeft - (nav.clientWidth-link.offsetWidth)/2;
      } else link.removeAttribute('aria-current');
    });
  }
  function schedule() {
    if (!pending) requestAnimationFrame(track);
    pending = true;
  }
  window.addEventListener('scroll', schedule, {passive:true});
  window.addEventListener('resize', schedule);
  window.addEventListener('wheel', () => { selected = ''; }, {passive:true});
  window.addEventListener('touchstart', () => { selected = ''; }, {passive:true});
  // One calendar serves the desktop rail and the small-screen dialog.
  const picker = one('#date-picker');
  const dateDialog = one('#date-dialog');
  const grid = one('#date-grid');
  const mobile = matchMedia('(max-width:780px)');
  const locale = document.documentElement.lang;
  const zh = locale.startsWith('zh');
  const inline = location.protocol === 'about:';
  const dayMs = 86400000;
  const iso = d => d.toISOString().slice(0,10);
  const today = iso(new Date(Date.now() + 8*3600000));
  const dateOf = str => new Date(str + 'T00:00:00Z');
  const addDays = (date, n) => new Date(dateOf(date).getTime() + n*dayMs);
  const format = (date, opts) => new Intl.DateTimeFormat(zh ? locale : 'en-GB', {timeZone:'UTC', ...opts}).format(date);
  const short = date => zh ? (date.getUTCMonth()+1)+'月'+date.getUTCDate()+'日' : format(date, {month:'short', day:'numeric'});
  const lastDay = days.length - 1;
  const amount = Number(picker.dataset.price);
  const money = amount > 0 ? amount.toLocaleString('en-US') : '';
  const futureDay = str => /^\d{4}-\d{2}-\d{2}$/.test(str) && str > today &&
    Number.isFinite(dateOf(str).getTime()) && iso(dateOf(str)) === str;
  const allDates = Object.entries(JSON.parse(picker.dataset.schedule))
    .flatMap(([mon, numbers]) => numbers.map(n => mon+'-'+String(n).padStart(2,'0')))
    .filter(futureDay).sort();
  const planning = !allDates.length;
  const params = inline ? null : new URL(location.href).searchParams;
  const requested = inline ? picker.dataset.initialDeparture : params.get('departure');
  const requestedPeople = Number(inline ? document.documentElement.dataset.people : params.get('people'));
  const start = inline ? document.documentElement.dataset.start : params.get('start');
  const end = inline ? document.documentElement.dataset.end : params.get('end');
  const filteredDates = futureDay(start) && futureDay(end) && start<end
    ? allDates.filter(day=>day>=start && day<=end) : [];
  let inRange = filteredDates.length>0;
  let dates = inRange ? filteredDates : allDates;
  const monthsFor = list => [...new Set(list.map(day=>day.slice(0,7)))];
  let months = monthsFor(dates);
  let party = Number.isInteger(requestedPeople) && requestedPeople>=1 && requestedPeople<=10 ? requestedPeople : 0;
  function showParty() {
    if(!party)return;
    const line = one('.search-party');
    line.textContent = zh ? '同行人數 · '+party+' 人' : party+(party===1?' traveller':' travellers');
    line.hidden = false;
  }
  let departure = (planning ? futureDay(requested) : dates.includes(requested)) ? requested : (inRange ? dates[0] : '');
  if (inRange) {
    const strip = one('.search-window');
    strip.hidden = false;
    const windowText = short(dateOf(start))+'–'+short(dateOf(end));
    strip.querySelector('span').textContent = zh ? windowText+' · '+dates.length+' 個班期'
      : windowText+' · '+dates.length+(dates.length===1?' departure':' departures');
    strip.querySelector('button').onclick = () => {
      strip.hidden = true;
      inRange = false;
      dates = allDates;
      months = monthsFor(dates);
      page = months.indexOf(departure.slice(0,7));
      syncDates();
      grid.querySelector('[aria-pressed=true]')?.focus({preventScroll:true});
    };
  }
  let page = Math.max(0,months.indexOf(departure.slice(0,7)));

  function dateButton(str, compact) {
    const date = dateOf(str);
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.date = str;
    button.setAttribute('aria-label',format(date,{dateStyle:'full'})+(money ? ', RM '+money : ''));
    button.setAttribute('aria-pressed',String(str===departure));
    const label = document.createElement('b');
    label.textContent = compact ? short(date) : date.getUTCDate();
    button.append(label);
    if (money) {
      const rate = document.createElement('small');
      rate.textContent = (compact?'RM ':'') + money;
      button.append(rate);
    }
    return button;
  }
  function drawMonth() {
    if (!months.length) return;
    const month = months[page];
    const first = dateOf(month+'-01');
    const count = new Date(Date.UTC(first.getUTCFullYear(),first.getUTCMonth()+1,0)).getUTCDate();
    one('#month').textContent = format(first,{month:'long',year:'numeric'});
    one('[data-month="-1"]').disabled = page===0;
    one('[data-month="1"]').disabled = page===months.length-1;
    grid.replaceChildren();
    for (let d=1; d<=count; d++) {
      const date = month+'-'+String(d).padStart(2,'0');
      const active = dates.includes(date);
      const cell = active ? dateButton(date,false) : document.createElement('span');
      if (!active) cell.textContent = d;
      if (d===1) cell.style.gridColumnStart = ((first.getUTCDay()+6)%7)+1;
      if (departure && date>departure && date<=iso(addDays(departure,lastDay))) cell.classList.add('in-trip');
      grid.append(cell);
    }
  }
  function syncDates() {
    showParty();
    if (!planning) {
      drawMonth();
      const quick = dates.slice(0,4);
      if (departure && !quick.includes(departure)) quick[3] = departure;
      one('#date-options').replaceChildren(...quick.map(str => dateButton(str,true)));
    }
    const chosen = Boolean(departure);
    for (const el of all('[data-before-date],#date-hint')) el.hidden = chosen;
    for (const el of all('[data-after-date],.range-set,#see-dates')) el.hidden = !chosen;
    for (const el of all('.party-total')) el.hidden = !chosen || planning || (party!==0 && party!==2);
    one('.trip-range').hidden = planning && !chosen;
    one('#plan-status').hidden = !planning || !chosen;
    for (const el of all('[data-offset]')) {
      el.hidden = !chosen;
      if (!chosen) {
        el.removeAttribute('datetime');
        el.textContent = '';
        continue;
      }
      const date = addDays(departure,Number(el.dataset.offset));
      el.dateTime = iso(date);
      el.textContent = el.closest('summary') ? short(date)+' '+format(date,{weekday:'short'}) : short(date);
      if (zh && el.closest('.edit-date')) el.textContent = (date.getUTCMonth()+1)+'/'+date.getUTCDate();
    }
    if (inline) {
      parent.postMessage({type:'beijing-offline-departure',date:departure,clearRange:!inRange},'*');
    } else {
      const withDate = href => {
        const url = new URL(href);
        if (party) url.searchParams.set('people',party);
        if (inRange) {
          url.searchParams.set('start',start);
          url.searchParams.set('end',end);
        } else {
          url.searchParams.delete('start');
          url.searchParams.delete('end');
        }
        if (departure) url.searchParams.set('departure',departure);
        else url.searchParams.delete('departure');
        return url;
      };
      const url = withDate(location.href);
      for(const link of all('.tour-book')) {
        link.hidden=planning;
        const booking=new URL(url);
        booking.hash='';
        booking.searchParams.set('booking','1');
        booking.searchParams.set('people',party||2);
        link.href=booking.href;
      }
      if (url.href !== location.href) history.replaceState(history.state,'',url);
      for (const link of all('[data-locale]')) {
        link.href = withDate(link.href);
      }
    }
    schedule();
  }
  for (const group of [grid, one('#date-options')]) {
    group.addEventListener('click', e => {
      const button = e.target.closest('[data-date]');
      if (!button) return;
      departure = button.dataset.date;
      page = months.indexOf(departure.slice(0,7));
      syncDates();
      group.querySelector('[aria-pressed=true]')?.focus({preventScroll:true});
    });
  }
  for (const button of all('[data-month]')) {
    button.addEventListener('click', () => {
      page = Math.min(months.length-1,Math.max(0,page+Number(button.dataset.month)));
      drawMonth();
      if (button.disabled) one('[data-month]:enabled')?.focus({preventScroll:true});
    });
  }
  function positionPicker() {
    if (!mobile.matches && dateDialog.open) dateDialog.close();
    (mobile.matches ? dateDialog : one('.booking')).append(picker);
  }
  mobile.addEventListener('change',positionPicker);
  positionPicker();
  for (const button of all('[data-open-dates]')) {
    button.addEventListener('click', () => {
      if (departure) {
        page = months.indexOf(departure.slice(0,7));
        drawMonth();
      }
      dateDialog.showModal();
      dateDialog.scrollTop = 0;
    });
  }
  picker.querySelector('[data-dismiss]').addEventListener('click', () => dateDialog.close());
  dateDialog.addEventListener('click', e => { if(e.target===dateDialog) dateDialog.close(); });
  one('#see-dates').addEventListener('click', () => {
    if (dateDialog.open) dateDialog.close();
    if (!inline && location.hash!=='#itinerary') location.hash = '#itinerary';
    else one('#itinerary').scrollIntoView({block:'start'});
    days[0].open = true;
  });
  if (planning) {
    for (const link of all('.tour-book')) link.hidden=true;
    // A preferred date is a planning aid only. Never generate departures or prices.
    for (const el of all('.weekdays,.month-header,#date-grid,#date-options,.trip-rate,.date-note')) el.hidden = true;
    for (const el of all('[data-planning-label]')) el.textContent = el.dataset.planningLabel;
    one('.date-request').hidden = false;
    const input = one('#preferred-date');
    input.min = iso(addDays(today,1));
    input.value = departure;
    input.addEventListener('change', () => {
      const valid = futureDay(input.value);
      input.setAttribute('aria-invalid',String(!valid));
      one('#date-error').hidden = valid;
      departure = valid ? input.value : '';
      syncDates();
    });
  }
  for (const button of all('[data-inquire]')) {
    button.addEventListener('click', () => {
      if (dateDialog.open) dateDialog.close();
      const message = one('#contact-form').elements.contactBody;
      const dateLabel = zh ? (planning ? '期望出發日' : '出發日') : (planning ? 'Preferred departure' : 'Departure');
      const details = [button.dataset.inquire];
      if (departure) details.push(dateLabel+' · '+departure);
      if (party) details.push(one('.search-party').textContent);
      message.value = details.join('\n');
      one('#contact-dialog').showModal();
    });
  }
  syncDates();
  // Return to the selected city’s product list, including the selected date and party.
  const entry = new URLSearchParams(inline ? document.documentElement.dataset.bj : location.search);
  const from = entry.get(inline ? 'view' : 'from');
  if (/^(?:beijing(?:-[a-z]+)?|xian|shanghai)$/.test(from || '')) {
    const bj = entry.get('bj');
    const names={beijing:['北京','Beijing'],xian:['西安','Xi’an'],shanghai:['上海','Shanghai']};
    const [zh,en]=names[from]||names.beijing;
    const label=document.documentElement.lang==='en'?en+' tours':'返回'+zh+'行程';
    for (const a of all('.story-back[data-return="trips"]')) {
      a.dataset.return=from;
      a.href='../../'+(bj?'?bj='+encodeURIComponent(bj):'')+'#'+from;
      a.lastChild.textContent=label;
    }
    if (!inline) for (const link of all('[data-locale]')) {
      const url=new URL(link.href);
      url.searchParams.set('from',from);
      if (bj) url.searchParams.set('bj',bj);
      link.href=url.href;
    }
  }
  const entryDay=inline ? document.documentElement.dataset.bjDay : '';
  if (entryDay) revealDay('#day-'+entryDay);
  else if (location.hash) revealDay(location.hash);
  if (!planning && typeof window.initTourReservation==='function') {
    window.initTourReservation({
      allDates, inline, selected:()=>({departure,party}),
      update(d,n) {
        if (inRange && d && !dates.includes(d)) {
          inRange=false;
          dates=allDates;
          months=monthsFor(dates);
          one('.search-window').hidden=true;
        }
        party=n;
        departure=d;
        page=Math.max(0,months.indexOf(d.slice(0,7)));
        syncDates();
      }
    });
  }
  track();
})();
