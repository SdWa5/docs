// Compares docs/speaker-pages.html, the list of what every page below the build plans has, with the pages themselves.
// `npm run check` runs it and `npm test` does not, so a list that is out of date never keeps the site from going online.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { groups } from '../catalog.mjs';
import { repoRoot } from '../render.mjs';
import { buildSite } from '../site.mjs';

const read = file => fs.readFileSync(path.join(repoRoot, file), 'utf8');
const [, json] = read('docs/speaker-pages.html').match(/<script type="application\/json" id="data">(.*?)<\/script>/s);
const data = JSON.parse(json);
const columns = Object.values(data.groups).flat();
const { pages } = buildSite({ diagram: () => '' });

/** What a page holds when it has the thing of that column. The others only a reader can judge. */
const signs = {
  Picture: /preview-closed\.webp"/,
  'Picture with a banana': /preview-scale\.webp"/,
  'Cut in 2D': /[/"]section\.(svg|webp)"/,
  'Cut in 3D': /[/"]cutaway\.webp"/,
  '3D model to turn': /3dviewer\.net/,
  'File for a small 3D print': /\.stl"/,
  'Driver sensitivity': /Driver sensitivity<\/h3>/,
  Weight: /\d kg\b/,
  'Air in the box': /\d L\b/,
  Tuning: /Tuned to/,
  'Measured at 1 m': /-level\.svg"/,
  'Measured in a hall': /-hall\.svg"/,
  'Measured at Krampustek': /-krampustek\.svg"/,
  'Our filters': /-filters\.svg"/,
  'Its type of box': /enclosure-types\/#/,
  'Speaker Simulator 5': /3d\.sdwa5\.org/,
};

test('the list has every page of the build plans under its name', () => {
  const online = groups.find(group => group.path === '/build-plans/').pages.map(page => `${page.path} ${page.name}`);
  const listed = [...data.speakers, ...data.guides].map(page => `${page.path} ${page.name}`);
  assert.deepEqual(listed.sort(), online.sort());
});

test('every mark of the list is a known one in a known column', () => {
  const known = ['yes', 'partly', 'no', '-'];
  for (const page of data.speakers) {
    assert.deepEqual(Object.keys(page.marks).filter(name => !columns.includes(name)), [], page.name);
    for (const name of columns) {
      const [mark, detail] = page.marks[name] ?? data.common[name] ?? [];
      assert.ok(known.includes(mark) && detail, `${page.name}: ${name}`);
    }
  }
  for (const page of data.guides) {
    assert.equal(page.marks.length, data.guideColumns.length, page.name);
    assert.deepEqual(page.marks.filter(mark => !known.includes(mark)), [], page.name);
  }
});

test('the marks of the list say what the pages hold', () => {
  const wrong = [];
  for (const page of data.speakers) {
    for (const [name, sign] of Object.entries(signs)) {
      const [mark] = page.marks[name] ?? data.common[name];
      const listed = mark === 'yes' || mark === 'partly';
      if (listed !== sign.test(pages.get(page.path))) wrong.push(`${page.name}: ${name} is "${mark}"`);
    }
  }
  assert.deepEqual(wrong, []);
});

test('the items the list names are still open', () => {
  const todo = { docs: read('TODO.md').split(/^17\. /m)[1], models: read('sdwa5-3d/TODO.md') };
  const items = new Set(json.match(/\b17\.\d+|\b(SPEC|SCN|WEB)-\d+/g));
  const gone = [...items].filter(item => (item.startsWith('17.')
    ? !new RegExp(`^ {4}${item.slice(3)}\\. `, 'm').test(todo.docs)
    : !todo.models.includes(`| ${item} `)));
  assert.deepEqual(gone, []);
});
