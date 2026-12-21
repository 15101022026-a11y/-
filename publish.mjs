// Copy beside build.mjs for a Git-connected build. Run "node publish.mjs" and publish "site".
// For production, set SITE_ORIGIN to the public HTTPS origin and SITE_INDEXABLE=true.
import { cp, mkdir, mkdtemp, readFile, readdir, stat, writeFile } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { tmpdir } from 'node:os';

const base = dirname(fileURLToPath(import.meta.url));
const source = process.argv[2] || base;
const output = process.argv[3] || join(base, 'site');
const origin = process.env.SITE_ORIGIN || process.env.CF_PAGES_URL || '';
const allowIndex = process.env.SITE_INDEXABLE === 'true' && (!process.env.CF_PAGES_BRANCH || process.env.CF_PAGES_BRANCH === 'main');
if (allowIndex && !process.env.SITE_ORIGIN) throw Error('Set SITE_ORIGIN to your production URL to enable indexing.');
if (origin && (!origin.startsWith('https://') || new URL(origin).origin !== origin.replace(/\/$/, ''))) throw Error('SITE_ORIGIN must be an HTTPS origin, without any path.');
const site = origin ? new URL(origin).origin : '';
const tempOrigin = 'https://unconfigured.invalid';
process.env.SITE_ORIGIN = site || tempOrigin;
const work = await mkdtemp(join(tmpdir(), 'linghang-assets-'));
await cp(join(source, 'src'), join(work, 'src'), { recursive: true });
await cp(join(source, 'build.mjs'), join(work, 'build.mjs'));
await import(pathToFileURL(join(work, 'build.mjs')).href);
const dist = join(work, 'dist');
const pages = join(dist, 'collection');
const paths = (await readdir(pages,{recursive:true})).filter(file=>file.endsWith('index.html')).sort();
if (!['', 'zh-hant'].every(prefix => paths.includes(join(prefix, 'index.html')))) throw Error('Missing E edition homepages');
await mkdir(output, {recursive:true});
await cp(join(dist, 'assets'), join(output,'assets'), {recursive:true});
const urls = [];
for (const file of paths) {
  const route = '/' + file.replaceAll('\\','/').replace(/index\.html$/,'');
  let html = await readFile(join(pages,file),'utf8');
  html = html.replace(/(href|src|poster)="(?:\.\.\/)+assets\//g,'$1="/assets/');
  if (!site) {
    html = html.replace(/^ *<link rel="(?:canonical|alternate)"[^\n]+\n/gm, '')
      .replace(/^ *<meta property="og:(?:url|image|image:alt)"[^\n]+\n/gm, '')
      .replaceAll(tempOrigin, '');
  }
  const redirect = html.includes('data-language-redirect');
  if (!redirect && allowIndex) html = html.replace('content="noindex,follow"', 'content="index,follow"');
  if (html.includes('chatgpt.site') || html.includes(tempOrigin)) throw Error('Invalid reference in '+file);
  if (!redirect && site && !html.includes('rel="canonical" href="'+site+route+'"')) throw Error('Incorrect canonical URL for '+file);
  const path = join(output,file);
  await mkdir(dirname(path), {recursive:true});
  await writeFile(path, html);
  if (!redirect) urls.push(site+route);
}
if (allowIndex) {
  const entries = urls.map(u => '  <url><loc>'+u+'</loc></url>').join('\n');
  await writeFile(join(output,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+entries+'\n</urlset>\n');
}
await writeFile(join(output,'robots.txt'), 'User-agent: *\nAllow: /\n'+(allowIndex ? 'Sitemap: '+site+'/sitemap.xml\n' : ''));
await writeFile(join(output,'404.html'), '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>Page not found | CHINA TALE</title><link rel="icon" type="image/svg+xml" href="/assets/china-tale-icon.svg"><main style="max-width:36rem;margin:16vh auto;padding:1.5rem;font:1.1rem/1.65 system-ui;color:#262622"><h1>Page not found</h1><p>We couldn’t find this page. You can search for a tour on the homepage.</p><a href="/">Explore China tours</a> · <a href="/zh-hant/" lang="zh-Hant">返回繁體中文首頁</a></main></html>');
for (const file of [...paths, '404.html']) {
  const url = new URL('/'+file.replaceAll('\\','/'), site || tempOrigin);
  const html = await readFile(join(output,file),'utf8');
  for(const [,ref] of html.matchAll(/\b(?:href|src|poster)="([^"]+)"/g)) {
    const target = new URL(ref,url);
    if(target.origin !== url.origin) continue;
    const dest = target.pathname + (target.pathname.endsWith('/') ? 'index.html':'');
    const real = join(output,dest);
    if (!(await stat(real)).isFile()) throw Error('Missing '+dest);
    if (target.hash && !((await readFile(real, 'utf8')).includes('id="'+decodeURIComponent(target.hash.slice(1))+'"'))) throw Error('Invalid link '+file+' -> '+ref);
  }
  for(const [,json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) JSON.parse(json);
}
console.log('E edition ready, '+urls.length+' pages. Local links and structured data validated. Indexing '+(allowIndex ? 'enabled' : 'off')+'.');
