import { reservation } from './reservation.mjs';
import { partyLimit } from './party-limits.mjs';
import { detail } from './tour-detail.mjs';
import { tour } from './tour.mjs';
import { copy } from './content.mjs';
import { checked, departures, labels, adultMYR } from './departures.mjs';
import { timeline } from './timeline.mjs';
import { itineraryGuide } from './itinerary-guide.mjs';

const text = {
  en: {
    play: 'Watch video', retry: 'Play again', error: 'Video unavailable. Check your connection and try again.',
    included: 'Included', excluded: 'Not included', lodging: 'Accommodation', meals: 'Meals',
    unverified: 'Departure dates on request', sold: 'No dates available', preview: 'Preview dates', soldNote: 'This tour is currently sold out. Choose a date to preview the itinerary only.',
    pending: 'Price on request', request: 'Ask for details', inquiry: 'I’d like to know more about this tour, including prices and availability.',
    hint: 'Select a departure to see your daily itinerary.', verify: 'Request a booking here. We will confirm availability and the final price.',
    preferred: 'Preferred date', plan: 'Plan dates', datesChecked: 'Departures checked',
    estimate: 'No departures are confirmed here. Pick a date to preview the itinerary. Dates and prices are subject to confirmation.',
    provisional: 'Provisional dates', dateError: 'Choose a future departure date.'
  },
  zh: {
    play: '播放视频', retry: '重新播放', error: '视频暂时无法播放，请检查网络后重试。',
    included: '费用包含', excluded: '费用不含', lodging: '住宿安排', meals: '餐饮安排',
    unverified: '班期待确认', sold: '暂无可订班期', preview: '预览日期', soldNote: '这条行程目前已售罄。可选择期望出发日预览行程，所选日期不代表实际班期。',
    pending: '价格待确认', request: '详细咨询', inquiry: '您好，我想了解以下行程的详细安排、价格和余位。',
    hint: '选择出发日期，查看每日安排。', verify: '提交申请后，我们会再确认余位及最终价格。',
    preferred: '期望出发日期', plan: '选择日期', datesChecked: '班期核对日期',
    estimate: '暂无已确认的班期。可选择期望出发日期预览每日行程，实际班期和价格待确认。',
    provisional: '预计日期，待确认', dateError: '请选择今天以后的出发日期。'
  },
  hant: {
    play: '播放影片', retry: '重新播放', error: '影片暫時無法播放，請檢查網路後再試。',
    included: '費用包含', excluded: '費用不含', lodging: '住宿安排', meals: '餐飲安排',
    unverified: '班期待確認', sold: '暫無可訂班期', preview: '預覽日期', soldNote: '這條行程目前已售罄。可選擇期望出發日預覽行程，所選日期不代表實際班期。',
    pending: '價格待確認', request: '詳細諮詢', inquiry: '您好，我想了解以下行程的詳細安排、價格和名額。',
    hint: '選擇出發日期，查看每日安排。', verify: '送出申請後，我們會再確認名額及最終價格。',
    preferred: '期望出發日期', plan: '選擇日期', datesChecked: '班期核對日期',
    estimate: '暫無已確認的出發日期。可選擇期望出發日期預覽每日行程，實際日期和價格待確認。',
    provisional: '預計日期，待確認', dateError: '請選擇今天以後的出發日期。'
  }
};

export function tourView({locale, assetBase, icon, escape, back, mark, language, links, product = tour}) {
  const t = copy[locale], s = product[locale], u = detail[locale], l = labels[locale], x = text[locale];
  const extra = product.extra === true;
  const lastDay = s.itinerary.length - 1;
  const schedule = product.departures ?? (extra ? {} : departures);
  const hasDates = Object.values(schedule).some(days => days.length > 0);
  const soldOut = product.soldOut && !hasDates;
  const planNote = soldOut ? x.soldNote : x.estimate;
  const planAction = hasDates ? x.plan : x.preview;
  const amount = Number(product.adultMYR ?? (extra ? 0 : adultMYR));
  const datesChecked = product.checked ?? (schedule === departures ? checked : '');
  const priceChecked = product.priceChecked ?? (extra ? '' : checked);
  const features = extra ? s.features : u.features;
  const stops = extra ? s.stops ?? s.itinerary.map(([title]) => title) : u.stops;
  const daily = extra ? s.timeline : timeline[locale];
  const heading = extra ? s.schedule || u.nav[1] : s.schedule;
  const sections = ['highlights','itinerary','prices','stay','notes'];
  const photos = extra ? s.gallery : [
    s.gallery[2], s.gallery[1],
    ['palace-roofs.jpg',u.extraPhotos[0],u.extraPhotos[0]],
    s.gallery[0],
    ['story-beijing.jpg',u.extraPhotos[1],u.extraPhotos[1]],
    ['forbidden-city.jpg',u.extraPhotos[2],u.extraPhotos[2]],
    ['shougang-park.jpg', l.photo, l.photo]
  ];
  const media = file => escape(/^https:\/\//i.test(file) ? file : `${assetBase}/${file}`);
  const photo = (i, attrs = '') => `<img src="${media(photos[i][0])}" class="${extra ? 'product-photo' : 'scene-'+i}"${photos[i][0]==='xian-sunset.jpg'?' data-frame="xian-sunset.jpg"':''} alt="${escape(photos[i][1])}" ${attrs}>`;
  const coverTiles = product.coverTiles ?? [product.poster===photos[1][0]?0:1, 2];
  const photoButton = (n, className, label = '') => `<button type="button" class="${className}" data-open-photo="${n}" aria-label="${escape(photos[n][1])}">${photo(n, className==='cover-frame' ? 'fetchpriority="high"' : 'loading="lazy"')}${label}</button>`;
  const videoButton = product.video ? `<button type="button" class="video-button cover-frame" aria-label="${x.play}" aria-haspopup="dialog" aria-controls="video-dialog">
            <img src="${media(product.poster || photos[0][0])}" data-frame="${escape(product.poster||photos[0][0])}" alt="${escape(s.title)}" fetchpriority="high" decoding="async">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="currentColor"><path d="M5 4.3c0-1 .95-1.55 1.84-1.04l9.57 5.7a1.2 1.2 0 0 1 0 2.08l-9.57 5.7C5.95 17.25 5 16.7 5 15.7z"/></svg>
          </button>` : '';
  const videoDialog = product.video ? `<dialog id="video-dialog" aria-labelledby="video-title">
    <header><h2 id="video-title">${escape(s.title)}</h2><button type="button" data-dismiss autofocus aria-label="${u.close}">${icon('X',22)}</button></header>
    ${product.videoNote ? `<p class="video-note">${escape(product.videoNote[locale])}</p>` : ''}
    <video controls playsinline preload="none" poster="${media(product.poster || photos[0][0])}" src="${media(product.video)}" aria-labelledby="video-title"></video>
    ${product.poster==='sight-theatre-1.jpg' ? `<small class="film-credit">${locale==='en'?'Cover photo':'封面攝影'} · <a target="_blank" rel="noopener noreferrer" href="https://commons.wikimedia.org/wiki/File:朱虹《太真外传》梅兰芳大剧院.jpg">老丁呀</a> · <a target="_blank" rel="noopener noreferrer" href="https://creativecommons.org/licenses/by/2.5">CC BY 2.5</a></small>` : ''}
    ${product.poster==='xian-bell-tower.jpg' ? `<small class="film-credit">${locale==='en'?'Cover photo':'封面攝影'} · <a target="_blank" rel="noopener noreferrer" href="https://commons.wikimedia.org/wiki/File:Xi%27an_Bell_Tower_-_54075117224.jpg">© Xiquinho Silva (xiquinhosilva)</a> · <a target="_blank" rel="noopener noreferrer" href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a></small>` : ''}
    <div class="video-error" role="status" hidden><span>${x.error}</span><button type="button" data-retry>${x.retry}</button></div>
  </dialog>` : '';
  const book = hasDates
    ? `<a class="button button-primary tour-book" href="?booking=1">${l.trip}${icon('ChevronDown',18)}</a>`
    : '';
  const ask = `<button type="button" class="button ${book?'button-secondary':'button-primary'} tour-enquire" data-inquire="${escape(x.inquiry+'\n'+s.title+' ('+product.id+')')}" aria-haspopup="dialog" aria-controls="contact-dialog">${icon('Enquiry',18)}<span>${x.request}</span>${locale==='en'?'<span class="compact-ask">Enquire</span>':''}</button>`;
  const actions = `<div class="booking-actions">${book}${ask}</div>`;
  const quote = Number.isFinite(amount) && amount > 0 && product.price;
  const price = quote
    ? `<div class="trip-rate"><span>${l.unit}</span> <strong>${escape(quote)}</strong> <span>${l.fee}</span></div>`
    : `<span class="pending-rate">${soldOut ? x.sold : hasDates ? x.pending : x.unverified}</span>`;
  const list = (heading, rows) => `<div><h3>${escape(heading)}</h3><ul>${rows.map(line => `<li>${escape(line)}</li>`).join('')}</ul></div>`;
  const section = (i, text, title = u.nav[i], action = '') => `<section class="trip-section" id="${sections[i]}" aria-labelledby="${sections[i]}-title">
        <div class="section-head"><h2 id="${sections[i]}-title">${escape(title)}</h2>${action}</div>
        ${text}
      </section>`;
  const room = ([title, text], glyph) => `<div class="stay-item">${icon(glyph,24)}<div><h3>${escape(title)}</h3><p>${escape(text)}</p></div></div>`;
  const featured = extra ? s.highlights : [1,0,2].map(i => [[3,2,4][i], [1,5,0][i], ...u.highlights[i]]);
  const highlights = featured.map(([day, picture, title, description]) => {
    return `<a class="highlight" href="#day-${day}" data-day-link>
          <span class="highlight-img">${photo(picture,'loading="lazy"')}</span>
          <div><div class="highlight-title"><h3>${escape(title)}</h3><span>${t.day(day)} ${icon('ChevronDown',16)}</span></div>
          <p>${escape(description)}</p></div>
        </a>`;
  }).join('\n        ');
  const guide=itineraryGuide({product,locale,escape,icon,media,u,l,photoButton});
  const event = ([period, activity, duration, text, points = []]) => `<li class="day-event">
    <span class="period">${escape(period)}</span>
    <div class="event-content">
      <div class="event-heading"><h4>${escape(activity)}</h4>${duration ? `<span>${icon('Clock3',15)}${escape(duration)}</span>` : ''}</div>
      ${text ? `<p>${escape(text)}</p>` : ''}
      ${guide.card(points)}
    </div>
  </li>`;
  const services = i => {
    const [meal, hotel] = extra ? s.services[i] : [l.food[i===0 ? 0 : i===lastDay ? 2 : 1], i < lastDay ? l.stay : ''];
    if (!meal && !hotel) return '';
    return `<div class="day-services">${meal ? `<span>${icon('Coffee',18)}${escape(meal)}</span>` : ''}${hotel ? `<span>${icon('Bed',18)}${escape(hotel)}</span>` : ''}</div>`;
  };
  const days = s.itinerary.map(([title], i) => `<li class="tour-day">
          <details id="day-${i+1}"${i<2?' open':''}>
            <summary><span class="day-label">${t.day(i+1)}</span><span class="day-title">${escape(title)}</span><time hidden data-offset="${i}"></time>${icon('ChevronDown',20)}</summary>
            <div class="day-copy">
              <ol class="event-list">${daily[i].map(event).join('\n')}</ol>
              ${services(i)}
            </div>
          </details>
        </li>`).join('\n        ');
  const toggle = `<button type="button" id="all-days" class="text-action" aria-controls="trip-days" data-expand="${u.expand}" data-collapse="${u.collapse}" hidden>${icon('Chevrons',17)}<span>${u.expand}</span></button>`;
  const info = `<div class="faq-list">${s.info.map(([q,a]) => `<details><summary>${escape(q)}<span class="disclosure-icon" aria-hidden="true"></span></summary><p>${escape(a)}</p></details>`).join('')}</div>`;
  const choose = `<span data-planning-label="${x.preferred}">${l.choose}</span>`;
  const dayOffset = `<time data-offset="0"></time>${lastDay ? ` – <time data-offset="${lastDay}"></time>` : ''}`;
  const stamp = (label, date) => `<span>${label} <time datetime="${escape(date)}">${escape(date)}</time></span>`;
  const dateNote = (quote && !extra ? l.note : x.verify)
    + (datesChecked && Object.keys(schedule).length ? stamp(x.datesChecked, datesChecked) : '')
    + (quote && priceChecked ? stamp(l.updated, priceChecked) : '');
  const calendar = `<div id="date-picker" data-initial-departure="" data-schedule='${JSON.stringify(schedule).replaceAll("'",'\\u0027')}' data-price="${quote ? amount : 0}">
        <div class="picker-heading"><h2 id="date-title">${icon('CalendarDays',22)}${choose}</h2><span>${escape(s.duration)}</span><button type="button" data-dismiss aria-label="${u.close}">${icon('X',22)}</button></div>
        <p class="search-party" hidden></p>
        <div class="search-window" hidden><span></span><button type="button">${locale==='en'?'All dates':'所有班期'}</button></div>
        <div class="date-request" hidden>
          <p id="request-note">${escape(planNote)}${soldOut && datesChecked ? stamp(x.datesChecked, datesChecked) : ''} </p>
          <input type="date" id="preferred-date" aria-labelledby="date-title" aria-describedby="request-note date-error" required>
          <p id="date-error" role="alert" hidden>${x.dateError}</p>
        </div>
        <div class="month-header">
          <button type="button" data-month="-1" aria-label="${l.prev}">${icon('ChevronDown',19)}</button>
          <strong id="month" aria-live="polite"></strong>
          <button type="button" data-month="1" aria-label="${l.next}">${icon('ChevronDown',19)}</button>
        </div>
        <div class="weekdays">${l.week.split(' ').map(w=>`<span>${w}</span>`).join('')}</div>
        <div id="date-grid" aria-labelledby="month" role="group"></div>
        <div class="trip-range" aria-live="polite">
          <span id="date-hint">${quote && !extra ? l.hint : x.hint}</span>
          <div class="range-set" hidden><span>${l.start} <time data-offset="0"></time></span>${icon('ChevronDown',17)}<span>${l.end} <time data-offset="${lastDay}"></time></span></div>
        </div>
        ${price}
        ${quote ? `<div class="party-total" hidden>${l.total} <b>RM ${(amount*2).toLocaleString('en-US')}</b></div>` : ''}
        ${actions}
        <button class="text-action" type="button" id="see-dates" hidden>${l.confirm}${icon('ChevronDown',16)}</button>
        <p class="date-note">${dateNote}</p>
      </div>`;
  const openDates = `data-open-dates aria-haspopup="dialog" aria-controls="date-dialog"`;
  const overview = `<button type="button" class="text-action route-button" aria-haspopup="dialog" aria-controls="route-dialog">${icon('Map',19)}${u.overview}</button>`;

  return `<a class="skip-link" href="#main">${t.skipLink}</a>
  <header class="wrap journal-header" id="page-top">
    <a class="brand" data-return="main" href="../../" aria-label="${t.homeLabel}">${mark}</a>
    <nav aria-label="${t.navigation}" class="tour-links">
      ${back}
      ${links.map(([id,label]) => `<a data-return="${id}" href="../../#${id}">${label}</a>`).join('\n      ')}
    </nav>
    ${language}
  </header>
  <main id="main">
    <div class="wrap trip-layout">
      <article class="trip-article">
        <div class="tour-intro">
          <div class="cover-meta">${icon('MapPin',17)} ${escape(s.label)} <i></i> ${escape(s.duration)}</div>
          <h1>${!extra && locale === 'en' ? 'Beijing, <em>Backstage</em>' : escape(s.title)}</h1>
          <p>${escape(extra ? s.tagline || s.lead : u.tagline)}</p>
        </div>
        <div class="tour-cover" aria-label="${u.album}" role="region">
          ${videoButton || photoButton(0,'cover-frame')}
          ${photoButton(coverTiles[0],'cover-tile')}
          ${photoButton(coverTiles[1],'cover-tile')}
          <button type="button" class="album-button" data-open-photo="0">${icon('Grid',17)}${u.album} (${photos.length})</button>
        </div>
        <ul class="tour-facts">${features.map((label,i)=>`<li>${icon(['Guests','Globe','Bed','Car'][i],21)}${escape(label)}</li>`).join('')}</ul>
        <div class="quick-dates">
          <button type="button" ${openDates}>${icon('CalendarDays',19)} ${choose}<span><b data-planning-label="${planAction}">${l.more}</b> ${icon('ChevronDown',16)}</span></button>
          <div id="date-options"></div><p data-planning-label="${escape(planNote)}">${quote && !extra ? l.quick : x.verify}</p>
        </div>
        <div class="trip-bar">
          <nav aria-label="${escape(heading)}">${sections.map((id,i)=>`<a href="#${id}"${i===0?' aria-current="location"':''}><span>${u.nav[i]}</span><span class="short-nav">${u.short[i]}</span></a>`).join('')}</nav>
          ${overview}
        </div>
        ${section(0,`<div class="highlight-list">${highlights}</div>`,u.nav[0],overview)}
        ${section(1,`<p class="day-note"><strong id="plan-status" hidden>${x.provisional}</strong> ${l.perDay}</p><ol id="trip-days">${days}</ol>`,heading,toggle)}
        ${section(2,`<div class="rate-note">${price}<p>${escape(!extra && !quote ? x.verify : s.terms)}</p></div><div class="tour-lists">${list(s.included || x.included,s.includes)}${list(s.excluded || x.excluded,s.excludes)}</div>`,s.fees || u.nav[2])}
        ${section(3,`<div class="stay-list">${room(extra ? [x.lodging, s.lodgingText] : u.lodging,'Bed')}${room(extra ? [x.meals, s.mealText] : u.meals,'Coffee')}</div>`)}
        ${section(4,info,s.notes || u.nav[4])}
      </article>
      <aside class="booking" aria-label="${l.choose}">${calendar}</aside>
    </div>
    <div class="mobile-booking">
      <div class="choose-departure" data-before-date>
        ${price}
        <button type="button" ${openDates}>${icon('CalendarDays',15)}<span data-planning-label="${planAction}">${l.choose}</span>${icon('ChevronDown',14)}</button>
      </div>
      <button type="button" class="edit-date" ${openDates} data-after-date hidden><span><span data-planning-label="${x.provisional}">${l.change}</span> ${icon('ChevronDown',15)}</span><b>${dayOffset}</b></button>
      ${actions}
    </div>
    <footer class="wrap trip-bottom">${back}<a class="text-action" href="#page-top">${u.top} ${icon('ChevronDown',18)}</a></footer>
  </main>
  ${book ? reservation({product, locale, assetBase, escape, icon, limit:partyLimit(product.id), price:quote?amount:0}) : ''}
  <dialog id="date-dialog" aria-labelledby="date-title"></dialog>
  ${videoDialog}
  ${guide.dialog()}
  <dialog id="photo-dialog" aria-label="${u.album}">
    <button type="button" data-dismiss aria-label="${u.close}" autofocus>${icon('X',25)}</button>
    <div class="light-stage">
      ${photos.map(([,alt,label],i)=>`<figure ${i===0?'':'hidden'}>${photo(i,'loading="lazy"')}<figcaption>${escape(label)}</figcaption></figure>`).join('')}
      <button type="button" data-step="-1" aria-label="${u.prev}">${icon('ChevronDown',28)}</button>
      <button type="button" data-step="1" aria-label="${u.next}">${icon('ChevronDown',28)}</button>
    </div>
    <span id="light-count" aria-live="polite"></span>
  </dialog>
  <dialog id="route-dialog" aria-labelledby="overview-title">
    <header><h2 id="overview-title">${u.overview}</h2><button type="button" data-dismiss autofocus aria-label="${u.close}">${icon('X',22)}</button></header>
    <ol>${stops.map((stop,i)=>`<li><a href="#day-${i+1}" data-day-link><span>${t.day(i+1)}</span><strong>${escape(stop)}</strong>${icon('ChevronDown',17)}</a></li>`).join('')}</ol>
  </dialog>`.replace(/^[ \t]+$/gm, '');
}
