// Post-build step. Renders every public route to static HTML (so crawlers, including AI bots that skip
// JavaScript, get real content) and writes per-page <head> tags, JSON-LD, sitemap.xml and llms.txt.
// Runs after `vite build` and `vite build --ssr` (see the "build" script).
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const dist = path.join(root, 'dist');
const ssrDir = path.join(root, 'dist-ssr');
const src = (p) => pathToFileURL(path.join(root, 'src', 'data', p)).href;

const { render } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href);
const { SITE } = await import(src('site.js'));
const { pages, buildSchema, absoluteUrl } = await import(src('seoPages.js'));
const { cities } = await import(src('locations.js'));
const { servicePages } = await import(src('servicePages.js'));
const { guides } = await import(src('guides.js'));

const template = await readFile(path.join(dist, 'index.html'), 'utf8');
const placeholder = '<div id="root"></div>';
if (!template.includes(placeholder)) throw new Error('index.html is missing the empty #root placeholder');
if (!template.includes('<!--JSONLD-->')) throw new Error('index.html is missing the <!--JSONLD--> marker');

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const setMeta = (html, re, replacement) => {
  if (!re.test(html)) throw new Error(`Template is missing a tag matching ${re}`);
  return html.replace(re, () => replacement);
};

function headFor(page) {
  const url = absoluteUrl(page.path);
  let html = template;
  html = setMeta(html, /<title>[\s\S]*?<\/title>/, `<title>${esc(page.title)}</title>`);
  html = setMeta(html, /<meta\s+name="description"[\s\S]*?\/>/, `<meta name="description" content="${esc(page.description)}" />`);
  html = setMeta(html, /<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${url}" />`);
  html = setMeta(html, /<link rel="alternate" hreflang="en-CA"[^>]*>/, `<link rel="alternate" hreflang="en-CA" href="${url}" />`);
  html = setMeta(html, /<link rel="alternate" hreflang="x-default"[^>]*>/, `<link rel="alternate" hreflang="x-default" href="${url}" />`);
  html = setMeta(html, /<meta property="og:url"[^>]*>/, `<meta property="og:url" content="${url}" />`);
  html = setMeta(html, /<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${esc(page.title)}" />`);
  html = setMeta(html, /<meta\s+property="og:description"[\s\S]*?\/>/, `<meta property="og:description" content="${esc(page.description)}" />`);
  html = setMeta(html, /<meta name="twitter:title"[^>]*>/, `<meta name="twitter:title" content="${esc(page.title)}" />`);
  html = setMeta(html, /<meta\s+name="twitter:description"[\s\S]*?\/>/, `<meta name="twitter:description" content="${esc(page.description)}" />`);
  const ld = JSON.stringify(buildSchema(page)).replace(/</g, '\\u003c');
  return html.replace('<!--JSONLD-->', `<script type="application/ld+json">${ld}</script>`);
}

// Pages that must never be indexed: strip indexing hints, canonical and schema.
const noindex = (html) =>
  html
    .replace(/<meta name="robots"[^>]*>/, '<meta name="robots" content="noindex, nofollow" />')
    .replace(/<meta name="googlebot"[^>]*>\s*/, '')
    .replace(/<link rel="canonical"[^>]*>\s*/, '')
    .replace(/<link rel="alternate" hreflang[^>]*>\s*/g, '')
    .replace('<!--JSONLD-->', '');

// React 19 emits hoisted resource hints (e.g. <link rel="preload" as="image">) at the start of the rendered body.
// They belong in <head>; leaving them inside #root would break hydration.
function splitHoisted(body) {
  const hoisted = [];
  let rest = body;
  for (let m = rest.match(/^<link [^>]*>/); m; m = rest.match(/^<link [^>]*>/)) {
    hoisted.push(m[0]);
    rest = rest.slice(m[0].length);
  }
  return { hoisted: hoisted.join(''), rest };
}

const withBody = (html, body) => {
  const { hoisted, rest } = splitHoisted(body);
  return html.replace('</head>', `${hoisted}</head>`).replace(placeholder, `<div id="root">${rest}</div>`);
};

// Indexable pages.
for (const page of pages) {
  const body = await render(page.path);
  const html = withBody(headFor(page), body);
  if (page.path === '/') {
    await writeFile(path.join(dist, 'index.html'), html);
    continue;
  }
  // `<path>.html` is what Vercel's cleanUrls serves at `/<path>`; `<path>/index.html` also covers static servers.
  const rel = page.path.slice(1);
  await mkdir(path.join(dist, rel), { recursive: true });
  await writeFile(path.join(dist, `${rel}.html`), html);
  await writeFile(path.join(dist, rel, 'index.html'), html);
}

// 404: served by Vercel with a real 404 status for unknown URLs.
const notFoundBody = await render('/this-page-does-not-exist');
await writeFile(path.join(dist, '404.html'), withBody(noindex(template), notFoundBody));

// Admin: empty client-rendered shell, kept apart from pre-rendered pages so hydration never mismatches.
await writeFile(path.join(dist, 'admin.html'), noindex(template));

// sitemap.xml
const lastmod = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .map(
    (p) => `  <url>
    <loc>${absoluteUrl(p.path)}</loc>
    <lastmod>${lastmod}</lastmod>
    <priority>${p.priority}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>
`;
await writeFile(path.join(dist, 'sitemap.xml'), sitemap);

// llms.txt: plain-language summary for AI assistants and answer engines.
const llms = `# ${SITE.name}

> ${SITE.name} buys scrap, junk, old, accident-damaged and non-running cars, SUVs and trucks in Ontario, Canada. Free towing, no-obligation cash offers (usually within about 15 minutes) and quick pickup, often same day or next day.

## Key facts
- Service area: ${cities.map((c) => c.name).join(', ')} and nearby communities in Ontario
- Vehicles accepted: scrap, junk, old, accident, flood-damaged and non-running cars, SUVs, trucks and vans
- Towing: free, whether or not the vehicle runs
- Payment: at pickup once ownership paperwork is confirmed
- What you need: vehicle ownership and a valid government photo ID
- Hours: daily, 7:00 AM to 10:00 PM
- Phone: ${SITE.phone}
- Email: ${SITE.email}

## Pages
- [Home](${absoluteUrl('/')}): overview, how it works, FAQ and quote form
${servicePages.map((s) => `- [${s.name}](${absoluteUrl('/' + s.slug)}): ${s.description}`).join('\n')}
${guides.map((g) => `- [${g.h1}](${absoluteUrl('/guides/' + g.slug)}): ${g.description}`).join('\n')}
${cities.map((c) => `- [Cash for cars in ${c.name}](${absoluteUrl('/cash-for-cars/' + c.slug)}): local pickup details for ${c.areas.slice(0, 4).join(', ')} and more`).join('\n')}
`;
await writeFile(path.join(dist, 'llms.txt'), llms);

await rm(ssrDir, { recursive: true, force: true });
console.log(`Pre-rendered ${pages.length} pages + 404.html + admin.html, sitemap.xml, llms.txt`);
