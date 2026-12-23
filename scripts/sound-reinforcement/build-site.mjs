// Builds the web pages of the sound reinforcement handbook for docs.sdwa5.org, one page per chapter.
//
// Usage: node build-site.mjs OUT
// Chromium draws the Mermaid diagrams here, so the pages hold finished SVGs and need no script. CHROME names the
// browser binary as in build.mjs. A diagram that does not render ends the run.
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';
import { here, renderPages } from './render.mjs';

const out = process.argv[2];
if (!out) {
  console.error('Usage: node build-site.mjs OUT');
  process.exit(2);
}

const sources = [];
renderPages({ diagram: source => { sources.push(source); return ''; } });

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

const drawn = svgs.values();
const pages = renderPages({ diagram: () => `<figure class="diagram">${drawn.next().value}</figure>\n` });
fs.mkdirSync(path.join(out, 'katex'), { recursive: true });
pages.forEach(([name, html]) => fs.writeFileSync(path.join(out, name), html));
fs.copyFileSync(path.join(here, 'site.css'), path.join(out, 'site.css'));
fs.copyFileSync(path.join(here, 'node_modules/katex/dist/katex.min.css'), path.join(out, 'katex/katex.min.css'));
fs.cpSync(path.join(here, 'node_modules/katex/dist/fonts'), path.join(out, 'katex/fonts'), { recursive: true });
console.log(JSON.stringify({ pages: pages.length, diagrams: svgs.length, out }));
