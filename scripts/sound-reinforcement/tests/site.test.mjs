// Checks the web pages without a browser: every file is a page, every formula and diagram is there, and every link
// inside the site lands on a page and a heading that exist.
import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { here, pageHref, renderHtml, renderPages, sourceFiles } from '../render.mjs';

const diagrams = [];
const pages = new Map(renderPages({ diagram: source => { diagrams.push(source); return ''; } }));
const all = [...pages.values()].join('');
const count = (html, pattern) => (html.match(pattern) || []).length;

test('every file of the handbook becomes one page, the index first', () => {
  assert.equal(pages.size, sourceFiles().length);
  assert.equal([...pages.keys()][0], 'index.html');
});

test('the pages hold the formulas and diagrams of the single document', () => {
  const book = renderHtml();
  assert.equal(count(all, /class="katex"/g), count(book, /class="katex"/g));
  assert.equal(count(all, /katex-error/g), 0);
  assert.equal(diagrams.length, count(book, /<pre class="mermaid">/g));
});

test('every link inside the site lands on a page and a heading', () => {
  const besides = ['../', 'site.css', 'katex/katex.min.css', 'sdwa5-sound-reinforcement.pdf'];
  const broken = [];
  for (const [name, html] of pages) {
    for (const [, href] of html.matchAll(/ href="([^"]+)"/g)) {
      if (/^https?:/.test(href) || besides.includes(href)) continue;
      const [page, anchor] = href.split('#');
      const target = pages.get(page || name);
      if (!target || (anchor && !target.includes(` id="${anchor}"`))) broken.push(`${name}: ${href}`);
    }
  }
  assert.deepEqual(broken, []);
});

test('the pages load nothing from elsewhere and run no script', () => {
  assert.equal(count(all, /<script|<iframe|<img|<link [^>]*href="https?:/g), 0);
});

test('links are rewritten for the site', () => {
  const pageOf = { 'sound-reinforcement.md': 'index.html', '03-decibels-levels-loudness.md': '03-decibels-levels-loudness.html' };
  assert.equal(pageHref('03-decibels-levels-loudness.md#dbu', 'ch02', pageOf), '03-decibels-levels-loudness.html#dbu');
  assert.equal(pageHref('../sound-reinforcement.md', 'ch02', pageOf), 'index.html');
  assert.equal(pageHref('#mains', 'ch17', pageOf), '#mains');
  assert.equal(pageHref('../acoustics.md#reflected', 'ch07', pageOf),
    'https://github.com/SdWa5/docs/blob/main/docs/acoustics.md#reflected');
  assert.equal(pageHref('../../sdwa5-3d/docs/signal-chain.md#mains', 'ch17', pageOf),
    'https://github.com/SdWa5/3d/blob/main/docs/signal-chain.md#mains');
  assert.equal(pageHref('https://example.org/a', 'ch01', pageOf), 'https://example.org/a');
});

test('the builders ask for a target, so no build lands in the repository by default', () => {
  for (const builder of ['build.mjs', 'build-site.mjs']) {
    const run = spawnSync(process.execPath, [path.join(here, builder)], { encoding: 'utf8' });
    assert.equal(run.status, 2, builder);
    assert.match(run.stderr, /^Usage: /, builder);
  }
});
