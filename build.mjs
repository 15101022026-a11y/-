import { cp, mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { editorial } from './src/collection.mjs';
import { tour } from './src/tour.mjs';
import { stories } from './src/stories.mjs';
import { picks, picksYear, picksCopy } from './src/picks.mjs';
import { galleryFor } from './src/gallery.mjs';
import { travelFaq } from './src/travel-faq.mjs';
import { icons } from './src/icons.mjs';
import { copy, routes, discover } from './src/content.mjs';

const project = fileURLToPath(new URL('.', import.meta.url));
const fromRoot = (file) => `${project}${file}`;
const cityIndex = JSON.stringify({
  cities: JSON.parse(await readFile(fromRoot('src/cities.json'), 'utf8')),
  licence: await readFile(fromRoot('src/assets/city-license.txt'), 'utf8')
}).replace(/</g, '\\u003c');
const origin = new URL(process.env.SITE_ORIGIN || 'https://beijing-first-routes.buzzy-pear-7642.chatgpt.site').origin;
const indexable = process.env.SITE_INDEXABLE === 'true';
const escape = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[character]);

function icon(name, size = 20) {
  return `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">${icons[name]}</svg>`;
}

const mark = '<svg class="brand-mark" width="42" height="42" viewBox="0 0 48 48" fill="currentColor" aria-hidden="true"><path d="M23 0h2v5Q34 11 41 11L39 14H9L7 11Q14 11 23 5ZM14 16H34Q38 19 45 20L43 23H5L3 20Q10 19 14 16ZM11 25H37Q40 28 48 29L46 32H2L0 29Q8 28 11 25ZM8 34H13V42H8ZM19 34H22V42H19ZM26 34H29V42H26ZM35 34H40V42H35ZM4 44H44V47H4Z"/></svg>';

function searchWords(entry) {
  return ['en', 'zh'].flatMap(lang => {
    const text = entry[lang];
    return [text.title, text.headline, text.summary, text.lead, ...text.itinerary.flat()];
  }).filter(Boolean).join(' ');
}

function routeCard(route, locale, assets, edit, index) {
  const t = copy[locale];
  const r = route[locale];
  const wall = edit && index === 0;
  const label = edit ? r.headline : r.title;
  return `<article class="route-card" id="${route.id}" data-route-card data-days="${route.days}" data-group="${route.group}" data-keywords="${escape(searchWords(route))}">
      <details class="route-details" name="journeys">
        <summary>
          <img src="${assets}/${wall ? 'autumn.jpg' : route.image}" alt="${escape(wall ? edit.wallAlt : r.alt)}" width="960" height="540" loading="lazy" decoding="async">
          <span class="route-heading"><span class="route-path">${escape(r.cities)}</span><span class="route-title">${escape(label)}</span></span>
          <span class="route-length">${t.duration(route.days)}</span>
          <span class="sr-only">${t.details}</span>
          <span class="disclosure-icon" aria-hidden="true"></span>
        </summary>
        <p class="route-summary">${escape(r.summary)}</p>
        <ol class="day-list">
          ${r.itinerary.map(([title, description], i) => `<li><span class="day-number">${t.day(i + 1)}</span><p><strong>${title}</strong> ${description}</p></li>`).join('\n          ')}
        </ol>
        ${edit ? '' : `<button class="button button-secondary card-quote" type="button" data-quote-route="${route.id}">${t.enquire}</button>`}
      </details>
    </article>`;
}

function picksSection(locale, assets) {
  const labels = picksCopy[locale];
  const tiles = picks.map((group) => {
    const id = 'picks-' + group.id;
    const art = `<img src="${assets}/${group.image}.jpg" alt="" width="${group.width}" height="${group.height}" loading="lazy" decoding="async">`;
    const list = group.items.map((pick, index) => {
      const trip = routes.find(route => route.id === pick.route);
      if (!trip) throw new Error('Unknown journey in ' + id + ': ' + pick.route);
      const [title, tip] = pick[locale];
      return `<li itemprop="itemListElement" itemscope itemtype="https://schema.org/ListItem">
              <meta itemprop="position" content="${index + 1}">
              <span class="pick-rank" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span>
              <div>
                <h4 itemprop="name">${escape(title)}</h4>
                <p itemprop="description">${escape(tip)}</p>
                <a href="#${trip.id}">${escape(labels.route(trip[locale].cities, trip.days))}</a>
              </div>
            </li>`;
    }).join('\n            ');
    return `<div class="pick-group" data-pick="${group.id}">
        <button class="pick-tile" type="button" aria-haspopup="dialog" aria-controls="${id}">
          <span class="pick-panorama">${art}</span>
          <span class="pick-caption">
            <span class="pick-name">${escape(group[locale])}</span>
            ${storyArrow}
          </span>
        </button>
        <dialog class="pick-dialog" id="${id}" aria-labelledby="${id}-title">
          <div class="pick-sheet" itemscope itemtype="https://schema.org/ItemList">
            <div class="pick-cover">
              ${art}
              <h3 id="${id}-title" itemprop="name">${escape(group[locale])}</h3>
            </div>
            <button class="pick-close" type="button" aria-label="${labels.close}" autofocus>${icon('X',22)}</button>
            <ol>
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
          <span class="picks-edition">${labels.edition(picksYear)}</span>
          <h2 id="picks-title">${labels.title}</h2>
        </div>
        <p>${labels.intro}</p>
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
  const zh = locale === 'zh';
  const [cover, ...contents] = stories;
  const lead = cover[locale];
  const items = contents.map(story => {
    const s = story[locale];
    return `<a class="story-link story-item" data-story="${story.slug}" href="./stories/${story.slug}/">
          <div class="story-topic">${escape(s.category)}${storyArrow}</div>
          <h3>${storyTitle(s.title)}</h3>
        </a>`;
  });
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
            <span class="story-read">${zh ? '阅读全文' : 'Read story'}${storyArrow}</span>
          </div>
        </a>
      </div>
      <div class="journal-list">
        ${items.join('\n        ')}
      </div>
    </section>`;
}

function storyPage(story, next, locale, collection) {
  const zh = locale === 'zh';
  const t = copy[locale];
  const s = story[locale];
  const assetBase = '../../' + (collection ? '../' : '') + (zh ? '../' : '') + 'assets';
  const path = `stories/${story.slug}/`;
  const enUrl = `${origin}/${path}`;
  const zhUrl = `${origin}/zh/${path}`;
  const canonical = zh ? zhUrl : enUrl;
  const alternate = (zh ? '../../../' : '../../zh/') + path;
  const photo = `${origin}/assets/${story.image}`;
  const schema = {
    '@context': 'https://schema.org', '@type': 'Article',
    headline: s.title, description: s.intro, inLanguage: t.language, image: photo,
    author: { '@type': 'Organization', name: t.brand, url: origin + (zh ? '/zh/' : '/') },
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
  <link rel="alternate" hreflang="en" href="${enUrl}">
  <link rel="alternate" hreflang="zh-Hans" href="${zhUrl}">
  <link rel="alternate" hreflang="x-default" href="${enUrl}">
  <meta property="og:type" content="article">
  <meta property="og:title" content="${escape(s.title)}">
  <meta property="og:description" content="${escape(s.intro)}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${photo}">
  <meta property="og:image:alt" content="${escape(s.alt)}">
  <link rel="icon" href="data:,">
  <link rel="stylesheet" href="${assetBase}/styles.css">
  ${collection ? `<link rel="stylesheet" href="${assetBase}/collection.css">` : ''}
  <script type="application/ld+json">${JSON.stringify(schema).replace(/</g,'\\u003c')}</script>
</head>
<body class="${collection ? 'collection ' : ''}reading">
  <a class="skip-link" href="#main">${t.skipLink}</a>
  <header class="wrap journal-header">
    <a class="brand" data-return="main" href="../../" aria-label="${t.homeLabel}">${mark}<span>${t.brand}</span></a>
    ${back}
    <a class="language-link" href="${alternate}" lang="${t.alternateLanguage}" hreflang="${t.alternateLanguage}">${icon('Globe',18)}${t.switchLanguage}</a>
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
</body>
</html>\n`;
}

async function buildStories(locale, collection) {
  const root = `dist/${collection ? 'collection/' : ''}${locale === 'zh' ? 'zh/' : ''}stories/`;
  await Promise.all(stories.map(async (story, i) => {
    const dir = fromRoot(root + story.slug);
    const next = stories[(i + 1) % stories.length];
    await mkdir(dir, { recursive: true });
    await writeFile(`${dir}/index.html`, storyPage(story, next, locale, collection));
  }));
}

function tourPrice(s) {
  return `<span class="tour-price"><span>${s.rate}</span> <strong>${tour.price}</strong> <span>${s.person}</span></span>`;
}

function tourFeature(locale, assets) {
  const s = tour[locale];
  return `<article class="tour-feature" id="tour-${tour.city}-${tour.id}" data-tour-offer data-days="${tour.days}" data-group="single" data-keywords="${escape([tour.id, tour.keywords, searchWords(tour)].join(' '))}">
        <a data-tour="${tour.id}" href="./tours/${tour.id}/" aria-labelledby="tour-name tour-kind tour-read">
          <span class="tour-thumb"><img src="${assets}/opera-beijing.jpg" width="1500" height="2151" loading="lazy" alt="${escape(s.photo)}"></span>
          <div class="tour-tease">
            <span class="tour-eyebrow" id="tour-kind">${s.label} · ${s.duration}</span>
            <h3 id="tour-name">${s.title}</h3>
            <p>${s.teaser}</p>
          </div>
          <div class="tour-peek">
            ${tourPrice(s)}
            <span class="tour-read" id="tour-read">${s.read} ${storyArrow}</span>
          </div>
        </a>
      </article>`;
}

function tourPage(locale, collection) {
  const zh = locale === 'zh';
  const t = copy[locale];
  const s = tour[locale];
  const assetBase = '../../' + (collection ? '../' : '') + (zh ? '../' : '') + 'assets';
  const path = `tours/${tour.id}/`;
  const enUrl = `${origin}/${path}`;
  const zhUrl = `${origin}/zh/${path}`;
  const canonical = zh ? zhUrl : enUrl;
  const alternate = (zh ? '../../../' : '../../zh/') + path;
  const photo = `${origin}/assets/opera-beijing.jpg`;
  const schema = {
    '@context': 'https://schema.org', '@type': 'TouristTrip',
    name: s.pageTitle, description: s.lead, url: canonical, image: photo,
    identifier: tour.id,
    tripOrigin: { '@type': 'City', name: zh ? '北京' : 'Beijing' },
    itinerary: {
      '@type': 'ItemList', numberOfItems: s.itinerary.length,
      itemListElement: s.itinerary.map(([name, description], i) => ({
        '@type': 'ListItem', position: i + 1, name, description, url: `${canonical}#day-${i + 1}`
      }))
    }
  };
  const back = `<a class="story-back" data-return="trips" href="../../#trips">${storyArrow}${s.back}</a>`;
  const book = `<a class="button button-primary tour-book" href="${escape(tour.url)}" target="_blank" rel="noopener noreferrer">${s.book} ${storyArrow}</a>`;
  const list = (heading, rows) => `<div><h3>${heading}</h3><ul>${rows.map(line => `<li>${escape(line)}</li>`).join('')}</ul></div>`;
  return `<!doctype html>
<html lang="${t.language}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escape(s.pageTitle)} | ${escape(t.brand)}</title>
  <meta name="description" content="${escape(s.lead)}">
  <meta name="robots" content="${indexable && !collection ? 'index' : 'noindex'},follow">
  <link rel="canonical" href="${canonical}">
  <link rel="alternate" hreflang="en" href="${enUrl}">
  <link rel="alternate" hreflang="zh-Hans" href="${zhUrl}">
  <link rel="alternate" hreflang="x-default" href="${enUrl}">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${escape(s.pageTitle)}">
  <meta property="og:description" content="${escape(s.lead)}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${photo}">
  <meta property="og:image:alt" content="${escape(s.photo)}">
  <link rel="icon" href="data:,">
  <link rel="stylesheet" href="${assetBase}/styles.css">
  ${collection ? `<link rel="stylesheet" href="${assetBase}/collection.css">` : ''}
  <script type="application/ld+json">${JSON.stringify(schema).replace(/</g,'\\u003c')}</script>
</head>
<body class="${collection ? 'collection ' : ''}reading tour-page">
  <a class="skip-link" href="#main">${t.skipLink}</a>
  <header class="wrap journal-header">
    <a class="brand" data-return="main" href="../../" aria-label="${t.homeLabel}">${mark}<span>${t.brand}</span></a>
    ${back}
    <a class="language-link" href="${alternate}" lang="${t.alternateLanguage}" hreflang="${t.alternateLanguage}">${icon('Globe',18)}${t.switchLanguage}</a>
  </header>
  <main class="wrap" id="main">
    <header class="tour-lead">
      <div class="tour-intro">
        <span class="tour-eyebrow">${s.label} · ${s.duration}</span>
        <h1>${zh ? s.title : 'Beijing, <em>Backstage</em>'}</h1>
        <p>${s.lead}</p>
        <div class="tour-quote">
          ${tourPrice(s)}
          <small>${s.terms}</small>
        </div>
        <div class="tour-actions">
          ${book}
          <a class="tour-read" href="#itinerary">${s.jump} ${storyArrow}</a>
        </div>
      </div>
      <img class="tour-art" src="${assetBase}/opera-poster.jpg" alt="${s.illustration}" width="1440" height="11592" fetchpriority="high">
    </header>
    <ul class="tour-facts">
      <li><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><circle cx="9" cy="7" r="4"/><path d="M2 21v-2q0-5 7-5t7 5v2m0-18a4 4 0 0 1 0 8m2 4q4 1 4 5v1"/></svg>${s.guests}</li>
      <li>${icon('Globe')}${s.language}</li>
      <li>${icon('Building2')}${s.lodging}</li>
      <li>${icon('Route')}${s.transfer}</li>
    </ul>
    <section class="tour-plan" id="itinerary" aria-labelledby="tour-heading">
      <h2 id="tour-heading">${s.schedule}</h2>
      <div class="tour-layout">
        <ol class="tour-days">
          ${s.itinerary.map(([title, text], i) => `<li class="tour-day">
            <span class="tour-num">${zh ? `第 ${i+1} 天` : `Day ${i+1}`}</span>
            <div><h3 id="day-${i+1}">${escape(title)}</h3><p>${escape(text)}</p></div>
          </li>`).join('\n          ')}
        </ol>
        <div class="tour-gallery">
          ${s.gallery.map(([file, alt, caption]) => `<figure><img src="${assetBase}/${file}" loading="lazy" alt="${escape(alt)}"><figcaption>${caption}</figcaption></figure>`).join('\n          ')}
        </div>
      </div>
    </section>
    <section class="tour-fees" aria-labelledby="tour-costs">
      <h2 id="tour-costs">${s.fees}</h2>
      <div class="tour-lists">${list(s.included,s.includes)}${list(s.excluded,s.excludes)}</div>
    </section>
    <section class="faq tour-notes" aria-labelledby="tour-notices">
      <h2 id="tour-notices">${s.notes}</h2>
      <div class="faq-list">${s.info.map(([q,a]) => `<details><summary>${escape(q)}<span class="disclosure-icon" aria-hidden="true"></span></summary><p>${escape(a)}</p></details>`).join('')}</div>
    </section>
    <footer class="tour-end">
      ${back}
      <div>${tourPrice(s)}<small>${s.priceLabel}</small></div>
      ${book}
    </footer>
  </main>
</body>
</html>\n`;
}

async function buildTour(locale, collection) {
  const dir = fromRoot(`dist/${collection ? 'collection/' : ''}${locale === 'zh' ? 'zh/' : ''}tours/${tour.id}`);
  await mkdir(dir, { recursive: true });
  await writeFile(`${dir}/index.html`, tourPage(locale, collection));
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
  const edit = useCollection ? editorial[locale] : null;
  const faq = travelFaq(locale);
  const d = { ...discover[locale], ...edit };
  const gallery = galleryFor(useCollection);
  const home = './';
  const alternate = locale === 'en' ? './zh/' : '../';
  const assets = edit ? (locale === 'en' ? '../assets' : '../../assets') : (locale === 'en' ? './assets' : '../assets');
  const canonical = `${origin}${locale === 'en' ? '/' : '/zh/'}`;

  return `<!doctype html>
<html lang="${t.language}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#ffffff">
  <title>${edit ? (locale === "en" ? "Private journeys | " : "私人定制｜") : ""}${escape(t.title)}</title>
  <meta name="description" content="${escape(edit ? edit.description : t.description)}">
  <meta name="robots" content="${indexable && !edit ? 'index' : 'noindex'},follow">
  <link rel="canonical" href="${canonical}">
  <link rel="alternate" hreflang="en" href="${origin}/">
  <link rel="alternate" hreflang="zh-Hans" href="${origin}/zh/">
  <link rel="alternate" hreflang="x-default" href="${origin}/">
  <link rel="icon" href="data:,">
  <link rel="preload" href="${assets}/dm-sans.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="${assets}/styles.css">
  ${edit ? `<link rel="stylesheet" href="${assets}/collection.css">` : ''}
  <script type="application/json" id="city-index">${cityIndex}</script>
  <script src="${assets}/interactions.js" defer></script>
  ${faqSchema(faq, t.language)}
</head>
<body${edit ? ' class="collection"' : ''}>
  <a class="skip-link" href="#main">${t.skipLink}</a>
  <header class="site-header">
    <div class="wrap header-inner">
      <a class="brand" href="${home}" aria-label="${t.homeLabel}">${mark}<span>${t.brand}</span></a>
      <nav class="nav-links" id="navigation" aria-label="${t.navigation}">
        <a href="#trips">${d.nav}</a>
        <a href="#picks">${picksCopy[locale].nav}</a>
        <a href="#stories">${locale === 'zh' ? '旅行故事' : 'Travel stories'}</a>
        <a href="#faq">${d.faq}</a>
        ${edit ? '' : `<a class="mobile-quote" href="#enquiry">${d.custom}</a>`}
      </nav>
      <div class="header-actions">
        <a class="language-link" href="${alternate}" lang="${t.alternateLanguage}" hreflang="${t.alternateLanguage}">${icon('Globe',18)}${t.switchLanguage}</a>
        ${edit ? '' : `<a class="button button-primary header-quote" href="#enquiry">${d.custom}</a>`}
        <button class="menu" type="button" aria-label="${d.menu}" aria-controls="navigation" aria-expanded="false">${icon('Menu',25)}${icon('X',25)}</button>
      </div>
    </div>
  </header>
  <main id="main">
    <section class="hero" aria-labelledby="hero-title">
      <div class="gallery" aria-live="off">
        ${gallery.map((scene,i)=>`<figure class="hero-slide${i===0?' is-active':''}" data-slide="${i}" data-scene="${scene.id}" aria-hidden="${i!==0}">
          <img src="${assets}/${scene.id}.jpg" alt="" width="${scene.width}" height="${scene.height}" fetchpriority="${i?'low':'high'}">
          <figcaption class="wrap">${icon('MapPin',17)}${escape(scene[locale])}</figcaption>
        </figure>`).join('\n        ')}
      </div>
      <div class="hero-inner">
        ${edit ? `<span class="intro">${edit.intro}</span>` : ''}
        <h1 id="hero-title">${d.title}</h1>
        <p>${d.detail}</p>
        <form id="tour-search" role="search" aria-label="${d.nav}" autocomplete="off" action="#trips">
          <div class="place">
            ${icon('Search',23)}
            <input type="search" id="tour-query" aria-label="${d.q}" placeholder="${d.q}" enterkeyhint="search" autocomplete="off" aria-controls="tour-suggestions" aria-expanded="false" role="combobox" aria-haspopup="listbox" aria-autocomplete="list">
            <div id="tour-suggestions" role="listbox" aria-label="${d.suggest}" hidden>
              <p>${d.suggest}</p>
              ${Array.from({ length: 6 }, () => `<button type="button" role="option" aria-selected="false" data-suggest="" hidden>${icon('MapPin',18)}<span></span></button>`).join('\n              ')}
            </div>
          </div>
          <button type="submit" class="search-button">${icon('Search',21)}<span>${d.submit}</span></button>
        </form>
      </div>
      ${edit ? '' : `<div class="dots wrap">${gallery.map((scene,i)=>`<button type="button" data-slide-to="${i}" aria-pressed="${!i}" aria-label="${escape(scene[locale])}"></button>`).join('')}</div>`}
    </section>
    <section class="wrap trips" id="trips" aria-labelledby="trips-title">
      <div class="trip-head">
        <h2 id="trips-title">${edit ? edit.sectionTitle : t.routesTitle}</h2>
        <div class="filters" role="group" aria-label="${t.routeFilters}">
          <button type="button" data-filter="all" aria-pressed="true">${d.all}</button>
          <button type="button" data-filter="single" aria-pressed="false">${d.local}</button>
          <button type="button" data-filter="multi" aria-pressed="false">${d.multi}</button>
        </div>
      </div>
      <div id="search-report" hidden>
        <span id="search-term"></span>
        <span id="route-count" role="status" data-one="${escape(t.results(1))}" data-many="${escape(t.results('{count}'))}">${t.results(routes.length + 1)}</span>
        <button type="button" data-reset-search>${d.clear}</button>
      </div>
      <div id="no-results" hidden>
        <h3 id="empty-title">${d.no}</h3>
        <p id="empty-tip">${d.tip}</p>
        <div class="city-planning" hidden>
          <h3></h3>
          <p></p>
          <a href="#faq-destinations">${locale==='en' ? 'How to plan a trip to another city' : '如何安排其他城市的行程'}</a>
          <a href="https://www.12306.cn/en/index.html" target="_blank" rel="noopener noreferrer">${locale==='en' ? 'Check rail connections' : '查询铁路交通'}</a>
        </div>
        ${edit ? '' : `<a href="#enquiry" class="button button-primary">${d.custom}</a>`}
      </div>
      ${tourFeature(locale, assets)}
      <div class="route-browser">
        <div class="journey-view" aria-hidden="true"></div>
        <div class="route-grid">
        ${routes.map((route, index) => routeCard(route, locale, assets, edit, index)).join('\n        ')}
        </div>
      </div>
      <p class="sample-label">${t.sample} · ${t.routesDescription}</p>
    </section>

    ${picksSection(locale, assets)}

    ${storySection(locale, assets)}

${edit ? '' : `    <section class="enquiry" id="enquiry" aria-labelledby="enquiry-title">
      <div class="wrap enquiry-inner">
        <div class="enquiry-intro section-heading">
          <h2 id="enquiry-title">${t.quoteTitle}</h2>
          <p>${t.quoteDescription}</p>
          <p class="market-note">${t.quoteFooter}</p>
        </div>
        <div class="enquiry-panel">
          <form id="trip-form" method="post" data-route-label="${escape(t.resultRoute)}" data-copied="${escape(t.copied)}" data-select-summary="${escape(t.selectSummary)}">
            <div class="form-grid">
              <div class="field field-full">
                <label for="trip-route">${t.route}</label>
                <select id="trip-route" name="route">
                  <option value="">${t.undecided}</option>
                  ${routes.map((route) => `<option value="${route.id}">${escape(route[locale].title)} · ${t.duration(route.days)}</option>`).join('\n                  ')}
                </select>
              </div>
              <div class="field">
                <label for="trip-month">${t.month} <span>${t.optional}</span></label>
                <select name="month" id="trip-month" data-field-label="${t.month}">
                  <option value="">${t.monthPlaceholder}</option>
                  ${t.months.map((month) => `<option value="${month}">${month}</option>`).join('\n                  ')}
                </select>
              </div>
              <div class="field">
                <label for="trip-travellers">${t.travellers}</label>
                <input type="number" name="travellers" id="trip-travellers" min="1" step="1" inputmode="numeric" placeholder="4" data-field-label="${t.travellers}" required>
              </div>
              <div class="field">
                <label for="trip-email">${t.email}</label>
                <input type="email" name="email" id="trip-email" data-field-label="${t.email}" autocomplete="email" maxlength="254" required>
              </div>
              <div class="field">
                <label for="trip-departure">${t.departure} <span>${t.optional}</span></label>
                <input type="text" name="departure" id="trip-departure" data-field-label="${t.departure}" maxlength="100" placeholder="${escape(t.departurePlaceholder)}">
              </div>
              <div class="field field-full">
                <label for="trip-notes">${t.notes} <span>${t.optional}</span></label>
                <textarea name="notes" id="trip-notes" data-field-label="${t.notes}" rows="3" maxlength="1000" placeholder="${escape(t.notesPlaceholder)}"></textarea>
              </div>
            </div>
            <button id="preview-button" class="button button-primary" type="submit" disabled>${t.formButton}</button>
            <p class="form-note">${t.formNote}</p>
            <noscript><p class="form-note">${t.scriptsNote}</p></noscript>
          </form>
          <div class="enquiry-result" id="enquiry-result" hidden>
            <label for="enquiry-summary">${t.resultTitle}</label>
            <textarea id="enquiry-summary" rows="5" readonly></textarea>
            <button type="button" class="button button-secondary" id="enquiry-copy">${t.copyButton}</button>
            <span class="copy-status" id="copy-status" role="status"></span>
          </div>
        </div>
      </div>
    </section>`}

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
      <a class="brand" href="${home}" aria-label="${t.homeLabel}">${mark}<span>${t.brand}</span></a>
      <p>${t.footerNote}</p>
    </div>
  </footer>
</body>
</html>\n`.replace(/^[ \t]+$/gm, '');
}

await mkdir(fromRoot('dist/zh'), { recursive: true });
await mkdir(fromRoot('dist/collection/zh'), { recursive: true });
await Promise.all([
  ...[false, true].flatMap(collection => ['en','zh'].map(locale => buildStories(locale, collection))),
  ...[false, true].flatMap(collection => ['en','zh'].map(locale => buildTour(locale, collection))),
  cp(fromRoot('src/assets'), fromRoot('dist/assets'), { recursive: true }),
  writeFile(fromRoot('dist/index.html'), page('en')),
  writeFile(fromRoot('dist/collection/index.html'), page('en', true)),
  writeFile(fromRoot('dist/collection/zh/index.html'), page('zh', true)),
  writeFile(fromRoot('dist/zh/index.html'), page('zh'))
]);
