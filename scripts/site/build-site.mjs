// Writes sdwa5.org/docs/ into a folder: every page, the pictures and downloads they need, and the search index, which
// also covers the pages in the sitemaps of the shop.
//
// Usage: node build-site.mjs OUT
// The sibling repositories have to be cloned (.github/scripts/clone-siblings.sh). Chromium draws the Mermaid diagrams
// here, so the pages hold finished SVGs. It also draws an SVG that opens a page once more as a picture for the preview
// of a link. CHROME names the browser binary as in build.mjs. ImageMagick makes the pictures small and measures them.
// A diagram that does not render and a page of the shop that does not answer end the run. The pages of SdWa5/dsp below
// /dsp/ are in the search index but not in OUT, because the server takes them from their repository.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { gunzipSync } from 'node:zlib';
import * as pagefind from 'pagefind';
import { chromium } from 'playwright-core';
import { german, origin } from './catalog.mjs';
import { here, repoRoot } from './render.mjs';
import { buildSite, outputPath, rigSource, withSizes } from './site.mjs';

const out = process.argv[2];
if (!out) {
  console.error('Usage: node build-site.mjs OUT');
  process.exit(2);
}

const sources = [];
const { copies } = buildSite({ diagram: source => { sources.push(source); return ''; } });
const pictures = new Map();

const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
let svgs;
try {
  const page = await browser.newPage();
  await page.addScriptTag({ path: path.join(here, 'node_modules/mermaid/dist/mermaid.min.js') });
  svgs = await page.evaluate(async sources => {
    // The boxes are sized for the font of this machine. Arial and Liberation Sans have the same widths.
    mermaid.initialize({
      startOnLoad: false, theme: 'neutral', fontFamily: 'Arial, "Liberation Sans", sans-serif',
      flowchart: { htmlLabels: false, useMaxWidth: false, rankSpacing: 25 },
    });
    const svgs = [];
    for (const [i, source] of sources.entries()) svgs.push((await mermaid.render('diagram-' + i, source)).svg);
    return svgs;
  }, sources);

  const canvas = await browser.newPage({ deviceScaleFactor: 2 });
  for (const [address, source] of copies) {
    if (!address.endsWith('.webp') || !source.endsWith('.svg')) continue;
    await canvas.setContent(`<img src="data:image/svg+xml;base64,${fs.readFileSync(source, 'base64')}">`);
    pictures.set(address, await canvas.locator('img').screenshot());
  }
} finally {
  await browser.close();
}

/** Makes the folder for a file of the site and returns where the file goes. */
function target(name) {
  const file = path.join(out, name);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  return file;
}

const drawn = svgs.values();
const site = buildSite({ diagram: () => `<figure class="diagram">${drawn.next().value}</figure>\n` });
fs.writeFileSync(target('sitemap.xml'), site.sitemap);
const sizes = new Map();
const measure = (address, file) => {
  const drawing = address.endsWith('.svg') && fs.readFileSync(file, 'utf8')
    .match(/<svg[^>]*? width="([\d.]+)"[^>]*? height="([\d.]+)"/);
  if (drawing) sizes.set(address, drawing.slice(1).map(Math.round));
  if (address.endsWith('.webp')) {
    sizes.set(address, execFileSync('identify', ['-format', '%w %h', file]).toString().split(' '));
  }
};
site.copies.forEach((source, address) => {
  const file = target(outputPath(address));
  if (address.endsWith('.webp')) {
    const input = pictures.get(address);
    execFileSync('convert', [input ? 'png:-' : source, '-resize', '1600x>', '-quality', '85', file], { input });
  } else {
    fs.copyFileSync(source, file);
  }
  measure(address, file);
});
const rig = path.join(repoRoot, rigSource);
fs.readdirSync(rig, { recursive: true }).forEach(name => measure(`/dsp/${name}`, path.join(rig, name)));
site.pages.forEach((html, address) => fs.writeFileSync(target(outputPath(address)), withSizes(html, address, sizes)));

const packages = path.join(here, 'node_modules');
fs.copyFileSync(path.join(here, 'site.css'), target('site.css'));
fs.copyFileSync(path.join(packages, 'katex/dist/katex.min.css'), target('katex/katex.min.css'));
fs.cpSync(path.join(packages, 'katex/dist/fonts'), path.join(out, 'katex/fonts'), { recursive: true });

/** The text at an address of the shop. Any answer but a good one ends the build. */
async function read(address) {
  const answer = await fetch(address);
  if (!answer.ok) throw new Error(`${address} answers ${answer.status}`);
  const body = Buffer.from(await answer.arrayBuffer());
  return (address.endsWith('.gz') ? gunzipSync(body) : body).toString();
}

const locations = async address => [...(await read(address)).matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map(([, location]) => location.replaceAll('&amp;', '&'));

// One search over everything. A visitor finds the pages in the language of the page they are on, and the docs, which
// are written once, from both.
const { index } = await pagefind.createIndex({
  excludeSelectors: ['nav', 'form', 'button', 'select', '.katex', '.modal', '.nav-tabs', '.btn-detail',
    '.cms-element-sidebar-filter', '.product-price-info', '.product-detail-buy', '.product-detail-review',
    '.cms-element-image-gallery'],
});

/** Title and description count as text, because they name a page in the words of a visitor. */
async function add(url, language, html, description = html.match(/<meta name="description"\s+content="([^"]*)"/)?.[1]) {
  const [, title] = html.match(/<title[^>]*>(.*?)<\/title>/s);
  const content = html
    .replace(/<html[^>]*>/, `<html lang="${language}">`)
    .replace(/<body[^>]*>/, body => `${body}<p data-pagefind-weight="10">${title}. ${description ?? ''}</p>`);
  const { errors } = await index.addHTMLFile({ url, content });
  if (errors.length) throw new Error(`${url}: ${errors.join(', ')}`);
}

const { origin: shop, pathname: base } = new URL(origin);
for (const [address, html] of site.searchable) {
  await add(base + address, 'en', html);
  await add(`/de${base}${address}`, 'de', html, german[address]);
}

const shopPages = [];
for (const [language, start] of [['en', ''], ['de', '/de']]) {
  for (const sitemap of await locations(`${shop}${start}/sitemap.xml`)) {
    for (const address of await locations(sitemap)) {
      const html = await read(address);
      const [head] = html.match(/<head>.*?<\/head>/s);
      const [main] = html.match(/<main\b.*<\/main>/s);
      // A sitemap is up to a day old, so the page itself says which address it has now.
      const [, current] = head.match(/<link rel="canonical" href="([^"]+)"/);
      await add(new URL(current).pathname, language, `<html>${head}<body>${main}</body></html>`);
      shopPages.push(address);
    }
  }
}
await index.writeFiles({ outputPath: path.join(out, 'pagefind') });
await pagefind.close();

console.log(JSON.stringify({
  pages: site.pages.size, diagrams: svgs.length, copies: site.copies.size, searchable: site.searchable.length,
  shopPages: shopPages.length, out,
}));
