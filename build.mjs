import { cp, mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { editorial } from './src/collection.mjs';
import { tourView } from './src/tour-view.mjs';
import { beijing } from './src/beijing.mjs';
import { tours, hiddenTourIds } from './src/catalog.mjs';
import { stories } from './src/stories.mjs';
import { picks, picksCopy } from './src/picks.mjs';
import { travelFaq } from './src/travel-faq.mjs';
import { headerTools, contactDialog } from './src/help.mjs';
import { icons } from './src/icons.mjs';
import { copy, routes, discover } from './src/content.mjs';

import { existsSync } from 'node:fs';
import { departures as defaultDepartures } from './src/departures.mjs';
import { partyLimit } from './src/party-limits.mjs';

const project = fileURLToPath(new URL('.', import.meta.url));
const workerBuild = existsSync(project+'app/api/reservations/route.ts');
const fromRoot = file => project + (workerBuild ? file.replace(/^dist\//,'dist/client/') : file);

// The request handler validates the same tours and dates that the calendar displays.
if (workerBuild) {
  const sale = tours.filter(hasDepartures).map(tour => ({
    id: tour.id,
    en: tour.en.title,
    hant: tour.hant.title,
    limit: partyLimit(tour.id),
    days: tour.days,
    dates: Object.entries(tour.departures ?? defaultDepartures).flatMap(([month, days]) =>
      days.map(day => month+'-'+String(day).padStart(2,'0')))
  }));
  await writeFile(fromRoot('app/api/reservations/schedule.json'), JSON.stringify(sale,null,2)+'\n');
}
if (process.argv.includes('--schedule-only')) process.exit(0);
const cityIndex = JSON.stringify({
  cities: JSON.parse(await readFile(fromRoot('src/cities.json'), 'utf8')),
  licence: await readFile(fromRoot('src/assets/city-license.txt'), 'utf8')
}).replace(/</g, '\\u003c');
const origin = new URL(process.env.SITE_ORIGIN || 'https://unconfigured.invalid').origin;
const indexable = process.env.SITE_INDEXABLE === 'true';
const escape = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[character]);

function icon(name, size = 20) {
  return `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">${icons[name]}</svg>`;
}

function mark(assets) {
  return `<img class="brand-logo" src="${assets}/china-tale.png" alt="CHINA TALE" width="720" height="240">`;
}

const languages = {
  en: { prefix: '', name: 'English', label: 'Choose language' },
  hant: { prefix: 'zh-hant/', name: '繁體中文', label: '切換語言' }
};
const locales = Object.keys(languages);
const pageUrl = (locale, path = '') => origin + '/' + languages[locale].prefix + path;

function alternateLinks(path = '') {
  const links = locales.map(key =>
    '<link rel="alternate" hreflang="' + copy[key].language + '" href="' + pageUrl(key, path) + '">');
  links.push('<link rel="alternate" hreflang="x-default" href="' + pageUrl('en', path) + '">');
  return links.join('\n  ');
}

// Relative links work for the base site, the collection and the standalone export.
function fontPreload(locale, assets) {
  const face = { en: 'latin', hant: 'tc' }[locale];
  return '<link rel="preload" href="' + assets + '/linghang-' + face + '.woff2" as="font" type="font/woff2" crossorigin>';
}

function languageMenu(locale, path = '') {
  const { name, label, prefix } = languages[locale];
  const root = '../'.repeat((prefix + path).split('/').length - 1) || './';
  const options = locales.map(key => {
    const item = languages[key];
    const lang = copy[key].language;
    if (key === locale) return '<span lang="' + lang + '" aria-current="page">' + item.name + '</span>';
    return '<a class="language-link" data-locale="' + key + '" lang="' + lang + '" hreflang="' + lang +
      '" href="' + root + item.prefix + path + '">' + item.name + '</a>';
  });
  return '<details class="language-menu"><summary class="language-trigger" aria-label="' + label + ' · ' + name + '">' +
    icon('Globe', 18) + name + '</summary><div class="language-options">' + options.join('') + '</div></details>';
}

function searchWords(entry) {
  // Match Simplified Chinese queries without offering a third interface.
  const searchLanguages = entry.zh ? [...locales, 'zh'] : locales;
  return searchLanguages.flatMap(lang => {
    const text = entry[lang];
    const sights = text.timeline?.flat().flatMap(([, , , , points]) => points?.map(([name]) => name) || []) || [];
    return [text.title, text.headline, text.summary, text.lead, text.teaser, text.label, ...text.itinerary.flat(), ...sights];
  }).filter(Boolean).join(' ');
}

// Reference itineraries are opened only from editorial links and saved bookmarks.
function sampleDialog(route, locale, assets, edit, index) {
  const t = copy[locale];
  const r = route[locale];
  const wall = edit && index === 0;
  const close = {en:'Close itinerary', zh:'关闭行程', hant:'關閉行程'}[locale];
  return `<dialog class="sample-itinerary" id="${route.id}" aria-labelledby="${route.id}-title">
    <div class="sample-content">
      <button class="pick-close" type="button" aria-label="${close}" autofocus>${icon('X',22)}</button>
      <img class="sample-cover" src="${assets}/${wall ? 'autumn.jpg' : route.image}" alt="${escape(wall ? edit.wallAlt : r.alt)}" width="960" height="540" loading="lazy" decoding="async">
      <div class="sample-body">
        <p class="sample-kind">${t.sample} · ${t.duration(route.days)}</p>
        <h2 id="${route.id}-title">${escape(r.cities)}</h2>
        <p>${escape(r.summary)}</p>
        <ol class="day-list">
          ${r.itinerary.map(([title, description], i) => `<li><span class="day-number">${t.day(i + 1)}</span><p><strong>${title}</strong> ${description}</p></li>`).join('\n          ')}
        </ol>
      </div>
    </div>
  </dialog>`;
}

function picksSection(locale, assets) {
  const labels = picksCopy[locale];
  const tiles = picks.map((group, i) => {
    const id = 'picks-' + group.id;
    const art = ({ image, width, height }) => `<img src="${assets}/${image}.jpg" alt="" width="${width}" height="${height}" loading="lazy" decoding="async">`;
    const list = group.items.map((pick, index) => {
      const [title, tip] = pick[locale];
      return `<li itemprop="itemListElement" itemscope itemtype="https://schema.org/ListItem">
              <meta itemprop="position" content="${index + 1}">
              <span class="pick-rank" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span>
              <div>
                <h4 itemprop="name">${escape(title)}</h4>
                <p itemprop="description">${escape(tip)}</p>
              </div>
            </li>`;
    }).join('\n            ');
    return `<div class="pick-group${i === 0 ? ' is-current' : ''}" data-pick="${group.id}">
        <a class="pick-tile" href="#${id}" aria-haspopup="dialog" aria-controls="${id}">
          <span class="pick-panorama">${art(group)}</span>
          <span class="pick-caption">
            <span class="pick-name">${escape(group[locale])}</span>
            ${storyArrow}
          </span>
        </a>
        <dialog class="pick-dialog" id="${id}" aria-labelledby="${id}-title">
          <div class="pick-sheet" itemscope itemtype="https://schema.org/ItemList">
            <div class="pick-cover">
              ${art(group.cover ?? group)}
              <h3 id="${id}-title" itemprop="name">${escape(group[locale])}</h3>
            </div>
            <button class="pick-close" type="button" aria-label="${labels.close}" autofocus>${icon('X',22)}</button>
            <ol tabindex="0" aria-labelledby="${id}-title">
            ${list}
            </ol>
          </div>
        </dialog>
      </div>`;
  }).join('\n      ');
  return `<section class="picks" id="picks" aria-labelledby="picks-title">
    <div class="wrap picks-layout">
      <div class="picks-intro">
        <div>
          <span class="picks-eyebrow">${escape(labels.eyebrow)}</span>
          <h2 id="picks-title">${escape(labels.title)}</h2>
        </div>
        <div class="picks-summaries">
          ${picks.map((group, i) => `<p${i === 0 ? ' class="is-current"' : ''}>${escape(group.intro[locale])}</p>`).join('\n          ')}
        </div>
      </div>
      <div class="picks-grid">
      ${tiles}
      </div>
    </div>
  </section>`;
}

const storyArrow = '<svg width="23" height="18" viewBox="0 0 24 18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><path d="M1 9h21m-7-7 7 7-7 7"/></svg>';

function storyTitle(title) {
  // Keep the phrase after a Chinese comma together when there is room for it.
  return escape(title).replace(/，(.+)$/, '，<span>$1</span>').replace('dim sum', 'dim&nbsp;sum');
}

function storySection(locale, assets) {
  const zh = locale !== 'en';
  const [cover] = stories;
  const lead = cover[locale];
  return `<section class="wrap journal" id="stories" aria-labelledby="stories-title">
      <div class="journal-spread">
        <h2 id="stories-title">${zh ? '旅行故事' : 'Travel stories'}</h2>
        <a class="story-link story-feature" data-story="${cover.slug}" href="./stories/${cover.slug}/">
          <div class="story-pair">
            <img src="${assets}/${cover.image}" loading="lazy" decoding="async" width="${cover.width}" height="${cover.height}" alt="">
            <img src="${assets}/story-market.jpg" loading="lazy" decoding="async" width="1680" height="1120" alt="">
          </div>
          <div class="story-summary">
            <span class="story-topic">${zh ? '北京' : 'Beijing'} · ${escape(lead.category)}</span>
            <h3>${storyTitle(lead.title)}</h3>
            <p>${escape(lead.intro)}</p>
            <span class="story-read">${{ en: 'Read story', zh: '阅读全文', hant: '閱讀全文' }[locale]}${storyArrow}</span>
          </div>
        </a>
      </div>
    </section>`;
}

function storyPage(story, next, locale, collection) {
  const zh = locale !== 'en';
  const t = copy[locale];
  const s = story[locale];
  const assetBase = '../../' + (collection ? '../' : '') + (zh ? '../' : '') + 'assets';
  const path = `stories/${story.slug}/`;
  const canonical = pageUrl(locale, path);
  const photo = `${origin}/assets/${story.image}`;
  const schema = {
    '@context': 'https://schema.org', '@type': 'Article',
    headline: s.title, description: s.intro, inLanguage: t.language, image: photo,
    author: { '@type': 'Organization', name: t.brand, url: pageUrl(locale) },
    mainEntityOfPage: canonical
  };
  const back = `<a class="story-back" data-return="stories" href="../../#stories">${storyArrow}${zh ? '旅行故事' : 'Travel stories'}</a>`;
  const route = routes.find(r => r.id === story.route);
  if (!route) throw new Error(`Missing itinerary for ${story.slug}`);
  return `<!doctype html>
<html lang="${t.language}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escape(s.title)} | ${escape(t.brand)}</title>
  <meta name="description" content="${escape(s.intro)}">
  <meta name="robots" content="${indexable && !collection ? 'index' : 'noindex'},follow">
  <link rel="canonical" href="${canonical}">
  ${alternateLinks(path)}
  <meta property="og:type" content="article">
  <meta property="og:title" content="${escape(s.title)}">
  <meta property="og:description" content="${escape(s.intro)}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${photo}">
  <meta property="og:image:alt" content="${escape(s.alt)}">
  <link rel="icon" type="image/svg+xml" href="${assetBase}/china-tale-icon.svg">
  ${fontPreload(locale, assetBase)}
  <link rel="stylesheet" href="${assetBase}/styles.css">
  <script src="${assetBase}/language.js" defer></script>
  <script src="${assetBase}/help.js" defer></script>
  ${collection ? `<link rel="stylesheet" href="${assetBase}/collection.css">` : ''}
  <script type="application/ld+json">${JSON.stringify(schema).replace(/</g,'\\u003c')}</script>
</head>
<body class="${collection ? 'collection ' : ''}reading">
  <a class="skip-link" href="#main">${t.skipLink}</a>
  <header class="wrap journal-header">
    <a class="brand" data-return="main" href="../../" aria-label="${t.homeLabel}">${mark(assetBase)}</a>
    ${back}
    ${headerTools(locale, languageMenu(locale, path), true, icon)}
  </header>
  <main class="wrap" id="main">
    <article class="${story.slug}">
      <header class="story-head">
        <span class="story-topic">${escape(s.category)}</span>
        <h1>${storyTitle(s.title)}</h1>
        <p>${escape(s.intro)}</p>
      </header>
      <img class="story-banner" src="${assetBase}/${story.image}" width="${story.width}" height="${story.height}" alt="${escape(s.alt)}" fetchpriority="high">
      <div class="story-body">
        ${s.sections.map(([title,...paragraphs]) => `<section>
          <h2>${escape(title)}</h2>
          ${paragraphs.map(p => `<p>${escape(p)}</p>`).join('\n          ')}
        </section>`).join('\n        ')}
        <a class="story-route" data-return="${route.id}" href="../../#${route.id}">
          <span><span class="story-topic">${zh ? '查看每日行程' : 'See the itinerary'}</span><strong>${escape(s.routeLabel)}</strong></span>
          ${storyArrow}
        </a>
      </div>
    </article>
    <nav class="story-end" aria-label="${zh ? '更多旅行故事' : 'More travel stories'}">
      ${back}
      <a data-story="${next.slug}" href="../${next.slug}/">
        <span class="story-topic">${zh ? '下一篇' : 'Read next'}</span>
        <strong>${storyTitle(next[locale].title)}${storyArrow}</strong>
      </a>
    </nav>
  </main>
  ${contactDialog(locale, icon)}
</body>
</html>\n`;
}

async function buildStories(locale, collection) {
  const root = `dist/${collection ? 'collection/' : ''}${languages[locale].prefix}stories/`;
  await Promise.all(stories.map(async (story, i) => {
    const dir = fromRoot(root + story.slug);
    const next = stories[(i + 1) % stories.length];
    await mkdir(dir, { recursive: true });
    await writeFile(`${dir}/index.html`, storyPage(story, next, locale, collection));
  }));
}

function tourCover(tour, s) {
  const file = tour.poster || (tour.extra ? s.gallery[0][0] : 'opera-beijing.jpg');
  const alt = s.gallery.find(([name]) => name === file)?.[1] || s.title;
  return { file, alt };
}

function tourListSchema(locale) {
  const list = {
    '@context': 'https://schema.org', '@type': 'ItemList', numberOfItems: tours.length,
    itemListElement: tours.map((tour, index) => ({
      '@type': 'ListItem', position: index + 1, name: tour[locale].title,
      url: pageUrl(locale, `tours/${tour.id}/`)
    }))
  };
  return '<script type="application/ld+json">' + JSON.stringify(list).replace(/</g, '\\u003c') + '</script>';
}

function hasDepartures(tour) {
  return Object.values(tour.departures ?? defaultDepartures).some(days => days.length > 0);
}

function tourFeature(tour, locale, assets, beijingList = false) {
  const landing = !beijingList;
  const prefix = beijingList ? 'bj-' : '';
  const s = tour[locale];
  const { file, alt } = tourCover(tour, s);
  const group = tour.city.includes('-') ? 'multi' : 'single';
  const read = s.read || (locale === 'en' ? 'View itinerary' : '查看行程');
  const video = { en: 'Video', zh: '视频', hant: '影片' }[locale];
  const unavailable = {en:'No dates available', zh:'暂无可订班期', hant:'暫無可訂班期'}[locale];
  const unverified = {en:'Departure dates on request',zh:'班期待确认',hant:'班期待確認'}[locale];
  let price = '';
  if (!hasDepartures(tour)) {
    price = `<span class="tour-price">${tour.soldOut ? unavailable : unverified}</span>`;
  } else if (tour.price) {
    price = `<span class="tour-price">${escape(s.rate || '')} <strong>${escape(tour.price)}</strong> <span>${escape(s.person || '')}</span></span>`;
  } else if (landing) {
    price = `<span class="tour-price">${locale === 'en' ? 'Price on request' : '價格請洽詢'}</span>`;
  }
  const search = [tour.id, tour.keywords, searchWords(tour), tour.video && 'video 视频 影片'].filter(Boolean).join(' ');
  return `<article class="tour-feature" id="${prefix}tour-${tour.city}-${tour.id}" ${beijingList ? 'data-bj-offer' : 'data-tour-offer'} data-days="${tour.days}" data-group="${group}" data-keywords="${escape(search)}">
        <a ${beijingList ? 'data-bj-product' : 'data-tour'}="${tour.id}" href="./tours/${tour.id}/${beijingList ? '?from=beijing' : ''}" aria-labelledby="${prefix}tour-name-${tour.id} ${prefix}tour-duration-${tour.id}${tour.video ? ' '+prefix+'tour-video-'+tour.id : ''} ${prefix}tour-read-${tour.id}">
          <span class="tour-thumb">
            <img src="${assets}/${escape(file)}" data-frame="${escape(file)}" loading="lazy" decoding="async" alt="${escape(alt)}">
            ${tour.video ? `<span class="tour-video-badge" id="${prefix}tour-video-${tour.id}" role="img" aria-label="${video}"><svg width="11" height="12" viewBox="0 0 11 12" fill="currentColor" aria-hidden="true"><path d="M1 1v10l9-5z"/></svg></span>` : ''}
          </span>
          <div class="tour-tease">
            <span class="tour-eyebrow">${escape(s.label)}</span>
            <h3 id="${prefix}tour-name-${tour.id}">${escape(s.title)}</h3>
            <p>${escape(s.teaser)}</p>
          </div>
          <div class="tour-peek">
            ${landing ? '<span class="tour-date" hidden></span>' : ''}
            ${price}
            <div class="tour-bottom">
              <span class="tour-read" id="${prefix}tour-read-${tour.id}">${landing ? (locale === 'en' ? 'View tour' : '查看行程') : escape(read)}${landing ? '' : ' '+storyArrow}</span>
              <span class="tour-duration" id="${prefix}tour-duration-${tour.id}">${landing ? icon('CalendarDays',17) : ''}${escape(s.duration)}</span>
            </div>
          </div>
        </a>
      </article>`;
}

function mainNavigation(locale, detail = false) {
  const en = locale === 'en';
  const link = (id, label) => {
    if (!detail) return `<a href="#${id}">${label}</a>`;
    const back = id === 'trips';
    return `<a ${back ? 'class="story-back" ' : ''}data-return="${id}" href="../../#${id}">${back ? storyArrow : ''}${label}</a>`;
  };
  const inquiry = (service, label, intro, prompt) =>
    `<button type="button" data-service="${service}" data-intro="${escape(intro)}" data-prompt="${escape(prompt)}" aria-haspopup="dialog" aria-controls="contact-dialog">${label}</button>`;
  return [
    link('discover-beijing', en ? 'Destinations' : '目的地'),
    link('trips', en ? 'Popular Routes' : '熱門路線'),
    inquiry('medical', en ? 'Medical Service' : '醫療服務',
      en ? 'Tell us the city, approximate dates and travel arrangements you need for your visit. Please leave out personal medical details.' : '請填寫就醫城市、大致日期與交通或語言協助需求。請勿提供病歷或個人醫療資料。',
      en ? 'For example, is a transfer to a hospital in Shanghai possible in May?' : '例如，五月在上海就醫，能否安排飯店與醫院之間的接送？'),
    inquiry('private', en ? 'Create My Trip<span class="private-label"> / Private Trip</span>' : '私人訂製行程',
      en ? 'Where would you like to go? Share your ideas for a private trip, even if your dates are flexible.' : '想去哪裡旅行？日期還沒決定也沒關係，先告訴我們你對私人行程的想法。',
      en ? 'What would you like to see or do? How much free time would you like?' : '有哪些想去的景點或想體驗的活動？想留多少自由時間？'),
    link('stories', en ? 'Travel Stories' : '旅行故事')
  ].join('\n        ');
}

function tourPage(tour, locale, collection) {
  const zh = locale !== 'en';
  const t = copy[locale];
  const s = tour[locale];
  const assetBase = '../../' + (collection ? '../' : '') + (zh ? '../' : '') + 'assets';
  const path = `tours/${tour.id}/`;
  const canonical = pageUrl(locale, path);
  const title = s.pageTitle || s.title;
  const cover = tourCover(tour, s);
  const photo = `${origin}/assets/${cover.file}`;
  const cities = zh ? { beijing: '北京', xian: '西安', shanghai: '上海' }
                    : { beijing: 'Beijing', xian: 'Xi’an', shanghai: 'Shanghai' };
  const schema = {
    '@context': 'https://schema.org', '@type': 'TouristTrip',
    name: title, description: s.lead, url: canonical, image: photo, inLanguage: t.language,
    identifier: tour.id,
    tripOrigin: { '@type': 'City', name: cities[tour.city.split('-')[0]] },
    itinerary: {
      '@type': 'ItemList', numberOfItems: s.itinerary.length,
      itemListElement: s.itinerary.map(([name, description], i) => ({
        '@type': 'ListItem', position: i + 1, name, description, url: `${canonical}#day-${i + 1}`
      }))
    }
  };
  const back = `<a class="story-back" data-return="trips" href="../../#trips">${storyArrow}${escape(s.back || (zh ? '全部行程' : 'All journeys'))}</a>`;
  return `<!doctype html>
<html lang="${t.language}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escape(title)} | ${escape(t.brand)}</title>
  <meta name="description" content="${escape(s.lead)}">
  <meta name="robots" content="${indexable && !collection ? 'index' : 'noindex'},follow">
  <link rel="canonical" href="${canonical}">
  ${alternateLinks(path)}
  <meta property="og:type" content="website">
  <meta property="og:title" content="${escape(title)}">
  <meta property="og:description" content="${escape(s.lead)}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${escape(photo)}">
  <meta property="og:image:alt" content="${escape(cover.alt)}">
  <link rel="icon" type="image/svg+xml" href="${assetBase}/china-tale-icon.svg">
  ${fontPreload(locale, assetBase)}
  <link rel="stylesheet" href="${assetBase}/styles.css">
  <script src="${assetBase}/language.js" defer></script>
  <script src="${assetBase}/help.js" defer></script>
  ${collection ? `<link rel="stylesheet" href="${assetBase}/collection.css">` : ''}
  <link rel="stylesheet" href="${assetBase}/tour.css">
  <link rel="stylesheet" href="${assetBase}/reservation.css">
  <script src="${assetBase}/reservation.js" defer></script>
  <script src="${assetBase}/tour.js" defer></script>
  <script type="application/ld+json">${JSON.stringify(schema).replace(/</g,'\\u003c')}</script>
</head>
<body class="${collection ? 'collection ' : ''}reading tour-page">
  ${tourView({
    product: tour, locale, assetBase, icon, escape, back, mark: mark(assetBase), language: headerTools(locale, languageMenu(locale, path), true, icon),
    navigation: mainNavigation(locale, true)
  })}
  ${contactDialog(locale, icon, true)}
</body>
</html>\n`;
}

async function buildTour(tour, locale, collection) {
  const dir = fromRoot(`dist/${collection ? 'collection/' : ''}${languages[locale].prefix}tours/${tour.id}`);
  await mkdir(dir, { recursive: true });
  await writeFile(`${dir}/index.html`, tourPage(tour, locale, collection));
}

function faqMarkup(items) {
  return items.map(({ id, question, paragraphs, links }) => {
    const answers = paragraphs.map(text => '<p>' + escape(text) + '</p>').join('');
    const resources = links.map(({ label, href }) => {
      const external = href.startsWith('https://') ? ' target="_blank" rel="noopener noreferrer"' : '';
      return '<a href="' + escape(href) + '"' + external + '>' + escape(label) + '</a>';
    }).join('');
    return '<details id="faq-' + id + '"><summary>' + escape(question)
      + '<span class="disclosure-icon" aria-hidden="true"></span></summary>'
      + answers + (resources ? '<div class="faq-links">' + resources + '</div>' : '') + '</details>';
  }).join('\n        ');
}

function faqSchema(items, language) {
  const page = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: language,
    mainEntity: items.map(({ question, paragraphs }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: paragraphs.join('\n\n') }
    }))
  };
  return '<script type="application/ld+json">' + JSON.stringify(page).replace(/</g, '\\u003c') + '</script>';
}

function page(locale, useCollection = false) {
  const t = copy[locale];
  const edit = editorial[locale];
  const faq = travelFaq(locale);
  const d = { ...discover[locale], ...edit };
  const home = './';
  const assets = useCollection ? (locale === 'en' ? '../assets' : '../../assets') : (locale === 'en' ? './assets' : '../assets');
  const canonical = pageUrl(locale);
  const en = locale === 'en';
  const bj = beijing(locale, assets, icon, escape, tour => tourFeature(tour, locale, assets, true));

  return `<!doctype html>
<html lang="${t.language}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#ffffff">
  <title>${en ? "China Small Group Tours | CHINA TALE" : "中國精選小團旅行｜CHINA TALE"}</title>
  <meta name="description" content="${escape(edit.description)}">
  <meta name="robots" content="${indexable && !useCollection ? 'index' : 'noindex'},follow">
  <link rel="canonical" href="${canonical}">
  ${alternateLinks()}
  <link rel="icon" type="image/svg+xml" href="${assets}/china-tale-icon.svg">
  ${fontPreload(locale, assets)}
  <link rel="stylesheet" href="${assets}/styles.css">
  <script src="${assets}/language.js" defer></script>
  <script src="${assets}/help.js" defer></script>
  <link rel="stylesheet" href="${assets}/collection.css">
  <script type="application/json" id="city-index">${cityIndex}</script>
  <script src="${assets}/interactions.js" defer></script>
  <link rel="stylesheet" href="${assets}/beijing.css">
  <script src="${assets}/beijing.js" defer></script>
  <link rel="stylesheet" href="${assets}/guide.css">
  <script src="${assets}/guide.js" defer></script>
  <link rel="stylesheet" href="${assets}/home.css">
  ${faqSchema(faq, t.language)}
  ${tourListSchema(locale)}
</head>
<body class="collection ct-home">
  <a class="skip-link" href="#main">${t.skipLink}</a>
  <header class="site-header">
    <div class="wrap header-inner">
      <a class="brand" href="${home}" aria-label="${t.homeLabel}">${mark(assets)}</a>
      ${bj.engines}
      <nav class="nav-links" id="navigation" aria-label="${t.navigation}">
        ${mainNavigation(locale)}
      </nav>
      <div class="header-actions">
        <button type="button" class="nav-search" data-find-tour aria-controls="tour-search" aria-label="${d.submit}"><span>${en ? 'Search' : '搜尋'}</span>${icon('Search',19)}</button>
        ${headerTools(locale, languageMenu(locale), false, icon)}
        <button class="menu" type="button" aria-label="${d.menu}" aria-controls="navigation" aria-expanded="false">${icon('Menu',25)}${icon('X',25)}</button>
      </div>
    </div>
  </header>
  <main id="main">
    <section class="hero" aria-labelledby="hero-title">
      <div class="gallery" aria-hidden="true">
        <img class="hero-scene wall is-current" src="${assets}/hero-great-wall.jpg" alt="" fetchpriority="high" data-hold="3450">
        <video class="hero-scene tea" src="${assets}/hero-tea.mp4" muted playsinline preload="none" disablepictureinpicture data-hold="2950"></video>
        <img class="hero-scene palace" src="${assets}/hero-palace.jpg" alt="" fetchpriority="low" decoding="async" data-hold="3100">
        <video class="hero-scene ramparts" src="${assets}/hero-ramparts.mp4" muted playsinline preload="none" disablepictureinpicture data-hold="3400"></video>
        <img class="hero-scene river" src="${assets}/hero-river.jpg" alt="" fetchpriority="low" decoding="async" data-hold="3300">
        <video class="hero-scene lion" src="${assets}/hero-lion.mp4" muted playsinline preload="none" disablepictureinpicture data-hold="3050"></video>
      </div>
      <div class="hero-inner">
        <span class="intro">${edit.intro}</span>
        <h1 id="hero-title">${d.title}</h1>
        <button class="open-finder" type="button" data-find-tour aria-haspopup="dialog" aria-controls="mobile-finder">${en ? 'Find your next trip' : '尋找精選行程'}${icon('Search',20)}</button>
        <form id="tour-search" role="search" aria-label="${d.nav}" autocomplete="off" action="#trips">
          <div class="place">
            ${icon('MapPin',20)}
            <input type="search" id="tour-query" aria-label="${d.q}" placeholder="${en ? 'Where to?' : '想去哪裡？'}" enterkeyhint="search" autocomplete="off" aria-controls="tour-suggestions" aria-expanded="false" role="combobox" aria-haspopup="listbox" aria-autocomplete="list">
            <div id="tour-suggestions" role="listbox" aria-label="${d.suggest}" hidden>
              <p>${d.suggest}</p>
              ${Array.from({ length: 6 }, () => `<button type="button" role="option" aria-selected="false" data-suggest="" hidden>${icon('MapPin',18)}<span></span></button>`).join('\n              ')}
            </div>
          </div>
          <div class="hs-choice hs-when">
            <button type="button" class="hs-trigger" id="hs-date" aria-expanded="false" aria-haspopup="dialog" aria-controls="hs-calendar">
              ${icon('CalendarDays',21)}<span>${en ? 'When?' : '何時出發？'}</span>${icon('ChevronDown',16)}
            </button>
            <div class="hs-panel" id="hs-calendar" role="dialog" aria-labelledby="hs-month" aria-describedby="hs-range-hint" hidden>
              <div class="hs-month-nav">
                <button type="button" data-hs-month="-1" aria-label="${en ? 'Previous month' : '上個月'}">${icon('ChevronDown',18)}</button>
                <strong id="hs-month" aria-live="polite"></strong>
                <button type="button" data-hs-month="1" aria-label="${en ? 'Next month' : '下個月'}">${icon('ChevronDown',18)}</button>
              </div>
              <div id="hs-range-hint" aria-live="polite"></div>
              <div class="hs-week" aria-hidden="true">${(en ? 'Mo Tu We Th Fr Sa Su' : '一 二 三 四 五 六 日').split(' ').map(day=>'<span>'+day+'</span>').join('')}</div>
              <div class="hs-grid"></div>
              <div class="hs-calendar-end">
                <span class="hs-legend">${en ? 'Departure' : '有班期'}</span>
                <button type="button" id="hs-one" hidden>${en ? 'This day only' : '只選當天'}</button>
                <button type="button" id="hs-clear">${en ? 'Any date' : '不限日期'}</button>
              </div>
            </div>
          </div>
          <div class="hs-choice hs-guests">
            <button type="button" class="hs-trigger" id="hs-guests" aria-expanded="false" aria-haspopup="dialog" aria-controls="hs-counter">
              ${icon('Guests',21)}<span>${en ? '2 travellers' : '2 位旅客'}</span>${icon('ChevronDown',16)}
            </button>
            <div class="hs-panel" id="hs-counter" role="dialog" aria-labelledby="hs-party-title" hidden>
              <div class="hs-step">
                <strong id="hs-party-title">${en ? 'Travellers' : '同行人數'}</strong>
                <button type="button" data-hs-step="-1" aria-label="${en ? 'Remove a traveller' : '減少人數'}">−</button>
                <output aria-live="polite">2</output>
                <button type="button" data-hs-step="1" aria-label="${en ? 'Add a traveller' : '增加人數'}">+</button>
              </div>
              <button type="button" id="hs-done">${en ? 'Done' : '完成'}</button>
            </div>
          </div>
          <button type="submit" class="search-button">${icon('Search',21)}<span>${d.submit}</span></button>
        </form>
      </div>
      <dialog id="mobile-finder" aria-labelledby="finder-title">
        <header><h2 id="finder-title">${d.submit}</h2><button type="button" class="close-finder" aria-label="${en ? 'Close search' : '關閉搜尋'}">${icon('X',23)}</button></header>
      </dialog>
    </section>
    <section class="wrap trips" id="trips" aria-labelledby="trips-title">
      <div class="trip-head">
        <div><p class="home-kicker">${en ? 'Featured tours' : '精選行程'}</p><h2 id="trips-title">${edit.sectionTitle}</h2></div>
      </div>
      <div id="search-report" hidden>
        <span id="search-term"></span>
        <span id="route-count" role="status" data-one="${escape(t.results(1))}" data-many="${escape(t.results('{count}'))}">${t.results(tours.length)}</span>
        <button type="button" data-reset-search>${d.clear}</button>
      </div>
      <div id="no-results" hidden>
        <h3 id="empty-title">${d.no}</h3>
        <p id="empty-tip">${d.tip}</p>
        <p id="hs-empty" hidden>${en ? 'Try another departure date or change the number of travellers.' : '請改選出發日期或調整同行人數。'}</p>
        <div class="city-planning" hidden>
          <h3></h3>
          <p></p>
          <a href="#faq-destinations">${locale==='en' ? 'How to plan a trip to another city' : '如何安排其他城市的行程'}</a>
          <a href="https://www.12306.cn/en/index.html" target="_blank" rel="noopener noreferrer">${{ en: 'Check rail connections', zh: '查询铁路交通', hant: '查詢鐵路交通' }[locale]}</a>
        </div>
      </div>
      <div class="tour-offers" data-visible="${tours.length}">
        ${tours.map(tour => tourFeature(tour, locale, assets)).join('\n        ')}
      </div>
    </section>

    ${bj.browse}
    ${bj.list}

    ${picksSection(locale, assets)}

    ${storySection(locale, assets)}

    <section class="wrap faq" id="faq" aria-labelledby="faq-title">
      <div class="faq-heading">
        <p class="intro">${t.faqRegion}</p>
        <h2 id="faq-title">${t.faqTitle}</h2>
      </div>
      <div class="faq-list">
        ${faqMarkup(faq)}
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="wrap footer-inner">
      <a class="brand" href="${home}" aria-label="${t.homeLabel}">${mark(assets)}</a>
      <p>${en ? 'Small-group journeys across China' : '中國精選小團旅行'}</p>
    </div>
  </footer>
  ${contactDialog(locale, icon, true)}
  ${routes.map((route, index) => sampleDialog(route, locale, assets, useCollection ? edit : null, index)).join('\n  ')}
</body>
</html>\n`.replace(/^[ \t]+$/gm, '');
}

// Keep bookmarks to the former Simplified Chinese edition working, including
// attraction fragments, selected departures and the return path to activities.
async function redirectOldChinesePages(collection) {
  const root = fromRoot('dist/' + (collection ? 'collection/' : '') + 'zh/');
  const paths = ['', ...stories.map(story => 'stories/' + story.slug + '/'),
    ...tours.map(tour => 'tours/' + tour.id + '/')];
  await Promise.all(paths.map(async path => {
    const target = '../'.repeat(path.split('/').length) + languages.hant.prefix + path;
    await mkdir(root + path, {recursive:true});
    await writeFile(root + path + 'index.html', `<!doctype html>
<html lang="zh-Hant" data-language-redirect>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex,follow">
  <title>繁體中文 | CHINA TALE</title>
  <script>location.replace(${JSON.stringify(target)} + location.search + location.hash)</script>
  <noscript><meta http-equiv="refresh" content="0;url=${target}"></noscript>
</head>
<body><a href="${target}">前往繁體中文版</a></body>
</html>\n`);
  }));
}

// Replace previously published detail pages, including old language aliases.
// A saved link to a paused tour should land on the current list, not another tour.
async function redirectHiddenTours(collection) {
  const root = fromRoot('dist/' + (collection ? 'collection/' : ''));
  const variants = [
    ['', 'en', '../../#trips', 'View tours'],
    ['zh-hant/', 'zh-Hant', '../../#trips', '查看行程'],
    ['zh/', 'zh-Hant', '../../../zh-hant/#trips', '查看行程']
  ];
  for (const id of hiddenTourIds) {
    for (const [prefix, lang, target, label] of variants) {
      const dir = root + prefix + 'tours/' + id + '/';
      await mkdir(dir, {recursive:true});
      await writeFile(dir + 'index.html', `<!doctype html>
<html lang="${lang}" data-language-redirect data-hidden-tour>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex,follow">
  <title>${label} | CHINA TALE</title>
  <script>location.replace(${JSON.stringify(target)})</script>
  <noscript><meta http-equiv="refresh" content="0;url=${target}"></noscript>
</head>
<body><a href="${target}">${label}</a></body>
</html>
`);
    }
  }
}

await Promise.all([
  ...[false, true].map(redirectHiddenTours),
  ...[false, true].map(redirectOldChinesePages),
  cp(fromRoot('src/assets'), fromRoot('dist/assets'), { recursive: true }),
  ...[false, true].flatMap(collection => locales.map(async locale => {
    const dir = fromRoot('dist/' + (collection ? 'collection/' : '') + languages[locale].prefix);
    await mkdir(dir, { recursive: true });
    await Promise.all([
      writeFile(dir + 'index.html', page(locale, collection)),
      buildStories(locale, collection),
      ...tours.map(tour => buildTour(tour, locale, collection))
    ]);
  }))
]);
