// Writes docs.sdwa5.org into a folder: every page, the pictures and downloads they need, and the search index.
//
// Usage: node build-site.mjs OUT
// The sibling repositories have to be cloned (.github/scripts/clone-siblings.sh). Chromium draws the Mermaid diagrams
// here, so the pages hold finished SVGs. CHROME names the browser binary as in build.mjs. ImageMagick's `convert` makes
// the pictures small. A diagram that does not render ends the run. The pages of SdWa5/dsp below /dsp/ are in the search
// index but not in OUT, because the server takes them from their own repository.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import * as pagefind from 'pagefind';
import { chromium } from 'playwright-core';
import { here } from './render.mjs';
import { buildSite, outputPath } from './site.mjs';

const out = process.argv[2];
if (!out) {
  console.error('Usage: node build-site.mjs OUT');
  process.exit(2);
}

const sources = [];
buildSite({ diagram: source => { sources.push(source); return ''; } });

const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
let svgs;
try {
  const page = await browser.newPage();
  await page.addScriptTag({ path: path.join(here, 'node_modules/mermaid/dist/mermaid.min.js') });
  svgs = await page.evaluate(async sources => {
    // The boxes are sized for the font of this machine. Arial and Liberation Sans have the same widths.
    mermaid.initialize({
      startOnLoad: false, theme: 'dark', fontFamily: 'Arial, "Liberation Sans", sans-serif',
      flowchart: { htmlLabels: false, useMaxWidth: false, rankSpacing: 25 },
    });
    const svgs = [];
    for (const [i, source] of sources.entries()) svgs.push((await mermaid.render('diagram-' + i, source)).svg);
    return svgs;
  }, sources);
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
site.pages.forEach((html, address) => fs.writeFileSync(target(outputPath(address)), html));
fs.writeFileSync(target('robots.txt'), site.robots);
fs.writeFileSync(target('sitemap.xml'), site.sitemap);
site.copies.forEach((source, address) => {
  if (address.endsWith('.webp')) {
    execFileSync('convert', [source, '-resize', '1600x>', '-quality', '85', target(outputPath(address))]);
  } else {
    fs.copyFileSync(source, target(outputPath(address)));
  }
});

const packages = path.join(here, 'node_modules');
for (const file of ['site.css', 'sdwa5-logo.webp', 'favicon.ico']) fs.copyFileSync(path.join(here, file), target(file));
fs.copyFileSync(path.join(packages, 'katex/dist/katex.min.css'), target('katex/katex.min.css'));
fs.cpSync(path.join(packages, 'katex/dist/fonts'), path.join(out, 'katex/fonts'), { recursive: true });
for (const font of ['dm-sans', 'space-grotesk']) {
  const source = path.join(packages, '@fontsource-variable', font);
  fs.copyFileSync(path.join(source, `files/${font}-latin-wght-normal.woff2`), target(`fonts/${font}.woff2`));
  fs.copyFileSync(path.join(source, 'LICENSE'), target(`fonts/${font}-LICENSE.txt`));
}

// One language for all, so the German statutes are found from the English pages too.
const { index } = await pagefind.createIndex({ forceLanguage: 'en', excludeSelectors: ['nav.tabs', '.katex'] });
for (const [url, content] of site.searchable) {
  const { errors } = await index.addHTMLFile({ url, content });
  if (errors.length) throw new Error(`${url}: ${errors.join(', ')}`);
}
await index.writeFiles({ outputPath: path.join(out, 'pagefind') });
await pagefind.close();

console.log(JSON.stringify({
  pages: site.pages.size, diagrams: svgs.length, copies: site.copies.size, searchable: site.searchable.length, out,
}));
