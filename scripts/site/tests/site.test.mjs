// Checks the pages of sdwa5.org/docs/ without a browser. The sibling repositories have to be cloned, because the build
// plans, the manuals and the pages of the sound system come from there (.github/scripts/clone-siblings.sh).
import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { german, leftOut, origin } from '../catalog.mjs';
import { here, renderFile, renderHtml, repoRoot } from '../render.mjs';
import { buildSite, linkResolver, outputPath, relative, withSizes, withTwins } from '../site.mjs';

const diagrams = [];
const { pages, copies, searchable, sitemap } = buildSite({
  diagram: source => { diagrams.push(source); return ''; },
});
const all = [...pages.values()].join('');
const count = (html, pattern) => (html.match(pattern) || []).length;

/** Makes a folder with empty files that is gone after the test. */
function folderWith(t, files) {
  const folder = fs.mkdtempSync(path.join(os.tmpdir(), 'sdwa5-site-'));
  t.after(() => fs.rmSync(folder, { recursive: true }));
  for (const file of files) {
    fs.mkdirSync(path.dirname(path.join(folder, file)), { recursive: true });
    fs.writeFileSync(path.join(folder, file), '');
  }
  return folder;
}

test('every page has one heading, a title of its own, a description and its address', () => {
  const titles = new Set();
  for (const [address, html] of pages) {
    const description = html.match(/<meta name="description" content="([^"]*)">/)[1].replace(/&#?\w+;/g, '-');
    const [, title] = html.match(/<title>(.*?)<\/title>/);
    titles.add(title);
    assert.ok(!title.includes('×'), `${address}: nobody types the sign of "${title}" into a search`);
    assert.equal(count(html, /<h1/g), 1, address);
    assert.ok(description.length >= 50 && description.length <= 160, `${address}: ${description.length} characters`);
    assert.ok(html.includes(`<link rel="canonical" href="${origin}${address}">`), address);
    assert.ok(!html.includes('noindex'), address);
  }
  assert.equal(titles.size, pages.size);
});

test('every link inside the site lands on a page, a file or a heading that exists', () => {
  const besides = ['/site.css', '/katex/katex.min.css', '/sound-reinforcement/sdwa5-sound-reinforcement.pdf'];
  const targets = new Map([...pages, ...searchable]);
  const files = new Set([...besides, ...copies.keys()]);
  const broken = [];
  for (const [address, html] of pages) {
    for (const [, target] of html.matchAll(/ (?:href|src)="([^"]+)"/g)) {
      if (/^(https?|mailto):/.test(target)) continue;
      const { pathname, hash } = new URL(target, origin + address);
      const [page, anchor] = [pathname.replace('/docs/', '/'), hash.slice(1)];
      if (files.has(decodeURI(page))) continue;
      const graph = path.join(repoRoot, 'sdwa5-dsp/docs', path.relative('/dsp', page));
      if (page.endsWith('.svg') && fs.existsSync(graph)) continue;
      const text = targets.get(page);
      if (!text || (anchor && !text.includes(` id="${decodeURIComponent(anchor)}"`))) {
        broken.push(`${address}: ${target}`);
      }
    }
  }
  assert.deepEqual(broken, []);
  assert.deepEqual([...copies.values()].filter(file => !fs.existsSync(file)), []);
});

test('the pages hold the formulas and diagrams of the single document', () => {
  const book = renderHtml();
  assert.equal(count(all, /class="katex"/g), count(book, /class="katex"/g));
  assert.equal(count(all, /katex-error/g), 0);
  assert.equal(diagrams.length, count(book, /<pre class="mermaid">/g));
});

test('the pages run no script and load nothing from elsewhere', () => {
  assert.equal(count(all, /<script|<iframe| src="https?:|<link rel="stylesheet" href="https?:/gi), 0);
});

// The shop serves them below /docs/ and /de/docs/.
test('links inside the site do not depend on where it is served', () => {
  assert.equal(count(all, / (href|src)="\//g), 0);
  assert.equal(relative('/', '/'), './');
  assert.equal(relative('/', '/dsp/stack.html'), 'dsp/stack.html');
  assert.equal(relative('/software/dsp-editor/', '/software/'), '../');
  assert.equal(relative('/sound-reinforcement/07-sound-indoors.html', '/site.css'), '../site.css');
});

test('the sitemap names every page once and none that search engines may not list', () => {
  const listed = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, url]) => url.replace(origin, ''));
  const expected = searchable.filter(([, html]) => !html.includes('content="noindex"')).map(([address]) => address);
  assert.deepEqual(listed.toSorted(), expected.toSorted());
  assert.ok(listed.includes('/') && listed.includes('/dsp/overview.html') && !listed.includes('/dsp/hall-rig.html'));
});

test('every German sentence belongs to a page of the search', () => {
  const addresses = new Set(searchable.map(([address]) => address));
  for (const address of Object.keys(german)) assert.ok(addresses.has(address), address);
});

test('the index begins with every page of the sound system', () => {
  const [, first] = pages.get('/').split('<section>');
  const rig = searchable.map(([address]) => address).filter(address => address.startsWith('/dsp/'));
  assert.ok(first.includes('<h2>Our sound system</h2>') && rig.length);
  for (const address of rig) assert.ok(first.includes(`href="${relative('/', address)}"`), address);
});

test('a page below another one is named there, or has a card of its own', () => {
  for (const index of ['/', '/software/']) {
    const cards = [...pages.get(index).matchAll(/<h[23]><a href="([^"]+)">/g)].map(([, href]) => href);
    const hasCard = address => cards.includes(relative(index, address));
    assert.ok(hasCard('/software/xdj-rr/') && hasCard('/software/xdj-rr/mods/'), index);
    assert.ok(!hasCard('/software/xdj-rr/device-files/'), index);
  }
  assert.equal(count(pages.get('/software/'), />XDJ-RR modding</g), 1);

  const way = address => [...pages.get(address).match(/<nav class="trail".*?<\/nav>/)[0].matchAll(/">([^<]+)<\/a>/g)]
    .map(([, name]) => name);
  assert.deepEqual(way('/software/xdj-rr/mods/'), ['Docs', 'Software']);
  assert.deepEqual(way('/software/xdj-rr/device-files/'), ['Docs', 'Software', 'DJ gear service app']);
});

test('cards stand in the order of the catalog, also those that lead to another site', () => {
  const names = [...pages.get('/software/').matchAll(/<h2><a [^>]*>(.*?)<\/a>/g)].map(([, name]) => name);
  assert.deepEqual(names.slice(0, 3), ['Speaker Simulator 5', 'DSP editor for the t.racks 8x8', 'USB stick and playlist tool']);
  assert.equal(names.at(-2), 'DJ gear service app');
});

test('the index lists the texts that stay on GitHub', () => {
  const list = pages.get('/').split('<h2>More on GitHub</h2>')[1];
  assert.ok(list.includes('href="https://github.com/SdWa5/vps/blob/main/docs/caddy.md"'));
  assert.ok(list.includes('href="https://github.com/SdWa5/docs/blob/main/docs/merch.md"'));
  assert.ok(!list.includes('docs/statuten.md'));
  assert.deepEqual(leftOut.filter(name => list.includes(name)), []);
});

test('a cabinet comes on a dark and on a light ground, and a graph once', () => {
  const pictures = [...copies.keys()].filter(address => address.startsWith('/build-plans/')
    && address.endsWith('.webp') && !address.endsWith('-light.webp'));
  // The picture that opens a page also stands on both lists and in the preview of a link, any other only on its page.
  const opening = new Set(pictures.filter(address => pages.get(path.posix.dirname(address) + '/')
    .includes(`<meta property="og:image" content="${origin}${address}">`)));
  assert.equal(opening.size, 8);
  for (const address of pictures) {
    const own = path.posix.dirname(address) + '/';
    for (const page of opening.has(address) ? [own, '/build-plans/', '/'] : [own]) {
      const [dark, light] = [address, address.replace('.webp', '-light.webp')].map(name => relative(page, name));
      assert.match(pages.get(page), new RegExp(`<img class="dark-only" src="${dark}" alt="([^"]*)" loading="lazy">`
        + `<img class="light-only" src="${light}" alt="\\1" loading="lazy">`), `${page}: ${address}`);
    }
  }
  const shown = kind => count(all, new RegExp(`<img ${kind}[^>]*\\.webp"`, 'g'));
  assert.equal(shown('class="dark-only" '), shown('class="light-only" '));
  assert.equal(shown(''), 2 * shown('class="dark-only" ') + 4);
  assert.equal(count(pages.get('/acoustics/'), /<img src="[^"]+\.webp" alt="[^"]+" class="graph" loading="lazy">/g),
    4);
});

test('the place at the top of a speaker page holds every picture of the page, and only there lies the banana for scale', () => {
  const speakers = [...pages.values()].filter(html => html.includes('class="slides"'));
  assert.equal(speakers.length, 7);
  for (const html of speakers) {
    const [slides, text] = html.split('<div class="slides"')[1].split('\n</div>');
    const choices = [...slides.matchAll(/<label><input type="radio" name="picture" autocomplete="off"( checked)?>(.*?)<\/label><figure>(.*?)<figcaption aria-hidden="true">(.*?)<\/figcaption><\/figure>/g)];
    const pictures = part => [...part.matchAll(/<img [^>]*\bsrc="([^"]+)" alt="([^"]+)"/g)];
    assert.ok(choices[0][1] && choices[0][2].includes('src="preview-closed.webp"'));
    assert.equal(count(slides, / checked>/g), 1);
    for (const [, , small, large, name] of choices) {
      assert.equal(small, large);
      assert.ok(pictures(small).every(([, , description]) => description === name), name);
    }
    // A picture in the text needs no click, so it stays there.
    const chosen = choices.flatMap(([, , small]) => pictures(small).map(([, source]) => source));
    assert.deepEqual(chosen.filter(source => !source.startsWith('preview-')), pictures(text).map(([, source]) => source));
    assert.ok(!text.includes('preview-scale'));
  }
});

test('the preview of a link has a picture that chat apps show', () => {
  const previews = [...all.matchAll(/<meta property="og:image" content="([^"]+)">/g)].map(([, address]) => address);
  assert.ok(previews.length > 9);
  for (const address of previews) {
    assert.ok(address.startsWith(origin) && address.endsWith('.webp'), address);
    assert.ok(copies.has(decodeURI(address.slice(origin.length))), address);
  }
});

test('a picture comes twice when it has a twin on a light ground', () => {
  const twins = ['/a/box-light.webp', '/dsp/speakers/box-light.svg'];
  const twice = html => withTwins(html, address => twins.includes(address));
  assert.equal(twice('<img src="/a/box.webp" alt="b">'),
    '<img class="dark-only" src="/a/box.webp" alt="b"><img class="light-only" src="/a/box-light.webp" alt="b">');
  assert.equal(twice('<img src="/dsp/speakers/box.svg" alt="">'), '<img class="dark-only" src="/dsp/speakers/box.svg"'
    + ' alt=""><img class="light-only" src="/dsp/speakers/box-light.svg" alt="">');
  assert.equal(twice('<img src="/a/own.webp" alt="">'), '<img src="/a/own.webp" alt="">');
});

test('a picture names its size, so the page does not grow while it loads', () => {
  const sizes = new Map([['/a/my box.webp', ['1200', '900']], ['/plan.svg', [520, 378]]]);
  const sized = html => withSizes(html, '/a/b/', sizes);
  assert.equal(sized('<img class="dark-only" src="../my%20box.webp" alt="">'),
    '<img width="1200" height="900" class="dark-only" src="../my%20box.webp" alt="">');
  assert.equal(sized('<img src="../../plan.svg" alt="">'), '<img width="520" height="378" src="../../plan.svg" alt="">');
  assert.equal(sized('<img src="https://example.org/plan.svg" alt="">'), '<img src="https://example.org/plan.svg" alt="">');
});

test('a link becomes a page, a copy next to the page or an address on GitHub', t => {
  const repo = folderWith(t, ['docs/a.md', 'docs/b.md', 'docs/c.md', 'docs/own.png', 'docs/box.png',
    'docs/box-light.png', 'docs/cut list.csv', 'docs/plan.pdf', 'docs/drawing.svg', 'docs/cad/own.png',
    'sdwa5-pmtools/README.md', 'sdwa5-3d/docs/print.md']);
  const copies = new Map();
  const addressOf = file => file === path.join(repo, 'docs/b.md') ? '/b/' : undefined;
  const resolve = linkResolver({ repo, addressOf, copies });
  const attributes = [];
  const follow = (href, page) => resolve({ path: '/a/', file: path.join(repo, 'docs/a.md'), ...page }, href, {
    attrSet: (name, value) => attributes.push(`${name} ${value || href}`),
  });

  assert.equal(follow('#here'), '#here');
  assert.equal(follow('https://example.org/a#b'), 'https://example.org/a#b');
  assert.equal(follow(`${origin}/b/#there`), '/b/#there');
  assert.equal(follow('b.md#there'), '/b/#there');
  assert.equal(follow('own.png'), '/a/own.webp');
  assert.equal(follow('box.png', { drawings: true }), '/a/box.webp');
  assert.equal(follow('own.png', { path: '/graphs/', drawings: true }), '/graphs/own.webp');
  assert.equal(follow('drawing.svg'), '/a/drawing.svg');
  assert.equal(follow('cut%20list.csv'), '/a/cut%20list.csv');
  assert.equal(follow('plan.pdf'), '/a/plan.pdf');
  assert.equal(follow('c.md#x'), 'https://github.com/SdWa5/docs/blob/main/docs/c.md#x');
  assert.equal(follow('../sdwa5-3d/docs/print.md'), 'https://github.com/SdWa5/3d/blob/main/docs/print.md');
  assert.equal(follow('../sdwa5-pmtools/README.md'), 'https://github.com/SdWa5/dolibarr-pmtools/blob/main/README.md');
  assert.equal(follow('cad/'), 'https://github.com/SdWa5/docs/tree/main/docs/cad');
  assert.deepEqual(attributes, ['class graph', 'class graph', 'download cut%20list.csv']);
  assert.deepEqual([...copies.keys()], ['/a/own.webp', '/a/box-light.webp', '/a/box.webp', '/graphs/own.webp',
    '/a/drawing.svg', '/a/cut list.csv', '/a/plan.pdf']);
  assert.throws(() => follow('gone.md'), /docs\/a\.md: gone\.md leads nowhere/);
  assert.throws(() => follow('cad/own.png'), /\/a\/own\.webp would come from two files/);
});

test('the handbook leads to the pages of the sound system, not to their Markdown', () => {
  const chapter = name => pages.get(`/sound-reinforcement/${name}.html`);
  assert.ok(chapter('01-signals-and-systems').includes('href="../dsp/routing.html"'));
  assert.ok(chapter('16-measurement').includes('href="../dsp/measurements.html#c3-spl-offset"'));
});

test('a page shows what GitHub shows', t => {
  const file = path.join(folderWith(t, ['a.md']), 'a.md');
  fs.writeFileSync(file, '<!-- made\nby a script -->\n# A\n\n## B\n\n## B\n\n'
    + '- [ ] open\n- [x] done\n- [link](x.md)\n\n![c](d.png)\n');
  const html = renderFile(file, { id: slug => slug, href: href => `/${href}`, diagram: () => '' });

  assert.match(html, /^<h1 id="a">A<\/h1>/);
  assert.match(html, /<h2 id="b">B<\/h2>\n<h2 id="b-1">B<\/h2>/);
  assert.match(html, /<li>☐ open<\/li>\n<li>☑ done<\/li>\n<li><a href="\/x\.md">link<\/a><\/li>/);
  assert.match(html, /<img src="\/d\.png" alt="c" loading="lazy">/);
});

test('an address is served from the file a web server looks for', () => {
  assert.equal(outputPath('/'), 'index.html');
  assert.equal(outputPath('/software/'), 'software/index.html');
  assert.equal(outputPath('/dsp/wiring.html'), 'dsp/wiring.html');
});

test('the builders ask for a target, so no build lands in the repository by default', () => {
  for (const builder of ['build.mjs', 'build-site.mjs']) {
    const run = spawnSync(process.execPath, [path.join(here, builder)], { encoding: 'utf8' });
    assert.equal(run.status, 2, builder);
    assert.match(run.stderr, /^Usage: /, builder);
  }
});
