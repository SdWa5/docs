// Renders the sound reinforcement handbook (index plus every chapter), either into one self-contained HTML document,
// which build.mjs prints to PDF, or into one web page per file, which build-site.mjs writes for docs.sdwa5.org.
// The tests check both without a browser.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import MarkdownIt from 'markdown-it';
import texmath from 'markdown-it-texmath';
import katex from 'katex';

export const here = path.dirname(fileURLToPath(import.meta.url));
export const repoRoot = path.resolve(here, '../..');

const { escapeHtml } = new MarkdownIt().utils;
const repository = 'https://github.com/SdWa5/docs/blob/main/';
const siblings = {
  'sdwa5-3d': 'https://github.com/SdWa5/3d/blob/main/',
  'sdwa5-dsp': 'https://github.com/SdWa5/dsp/blob/main/',
  'sdwa5-vps': 'https://github.com/SdWa5/vps/blob/main/',
};

/**
 * Lists the source files in reading order as [sectionId, absolutePath]: the index as ch00, the numbered chapters,
 * then the appendices as appx1, appx2 and so on.
 */
export function sourceFiles(repo = repoRoot) {
  const dir = path.join(repo, 'docs/sound-reinforcement');
  const names = fs.readdirSync(dir).sort();
  return [['ch00', path.join(repo, 'docs/sound-reinforcement.md')]]
    .concat(names.filter(f => /^\d\d-.*\.md$/.test(f)).map(f => ['ch' + f.slice(0, 2), path.join(dir, f)]))
    .concat(names.filter(f => /^appendix-.*\.md$/.test(f)).map((f, i) => ['appx' + (i + 1), path.join(dir, f)]));
}

/** GitHub's heading slug: lowercase, punctuation dropped, spaces to hyphens. */
export const slug = s => s.trim().toLowerCase().replace(/<[^>]+>/g, '')
  .replace(/[^\p{L}\p{N}\- _]/gu, '').replace(/ /g, '-');

/** Maps a link to a sibling repository or to another document of this one to its GitHub URL. */
function githubHref(p, anchor, current) {
  const m = p.match(/^(?:\.\.\/)+(sdwa5-3d|sdwa5-dsp|sdwa5-vps)\/(.*)$/);
  const url = m ? siblings[m[1]] + m[2]
    : repository + path.normalize(path.join(current === 'ch00' ? 'docs' : 'docs/sound-reinforcement', p));
  return url + (anchor ? '#' + anchor : '');
}

/**
 * Maps a Markdown link to its target in the single document. Links between chapters become in-document anchors
 * (section id plus heading slug), links to sibling repositories and other docs become GitHub URLs.
 */
export function rewriteHref(href, current, idOf) {
  if (/^[a-z]+:/i.test(href)) return href;
  const [p, a = ''] = href.split('#');
  if (!p) return '#' + current + '-' + a;
  const id = idOf[path.basename(p)];
  return id ? '#' + id + (a ? '-' + a : '') : githubHref(p, a, current);
}

/** Maps a Markdown link to its target on the site, where every file of the handbook is a page of its own. */
export function pageHref(href, current, pageOf) {
  if (/^([a-z]+:|#)/i.test(href)) return href;
  const [p, a = ''] = href.split('#');
  const page = pageOf[path.basename(p)];
  return page ? page + (a ? '#' + a : '') : githubHref(p, a, current);
}

/**
 * Renders one Markdown file. `id` turns a heading's slug into its id, `href` maps a link to its target and
 * `diagram` turns the source of a Mermaid diagram into HTML.
 */
function renderFile(file, { id, href, diagram }) {
  const md = new MarkdownIt({ html: false, linkify: false, typographer: false })
    .use(texmath, { engine: katex, delimiters: 'dollars' });
  const fence = md.renderer.rules.fence;
  md.renderer.rules.fence = (t, i, o, e, s) => t[i].info.trim() === 'mermaid'
    ? diagram(t[i].content) : fence(t, i, o, e, s);
  md.core.ruler.push('ids', st => {
    st.tokens.forEach((t, i) => {
      if (t.type === 'heading_open') {
        t.attrSet('id', id(slug(st.tokens[i + 1].children.map(c => c.content).join(''))));
      }
      if (t.type === 'inline') {
        (t.children || []).forEach(c => {
          if (c.type === 'link_open') c.attrSet('href', href(c.attrGet('href')));
        });
      }
    });
  });
  return md.render(fs.readFileSync(file, 'utf8'));
}

/** Renders all chapters into one HTML page. `built` is the date printed in the footer note. */
export function renderHtml({ repo = repoRoot, built = new Date().toISOString().slice(0, 10) } = {}) {
  const files = sourceFiles(repo);
  const idOf = Object.fromEntries(files.map(([id, p]) => [path.basename(p), id]));
  let body = '';
  for (const [id, p] of files) {
    const chapter = renderFile(p, {
      id: heading => id + '-' + heading,
      href: href => rewriteHref(href, id, idOf),
      diagram: source => `<pre class="mermaid">${escapeHtml(source)}</pre>`,
    });
    body += `<section class="chapter" id="${id}">${chapter}</section>\n`;
  }

  const katexDir = path.join(here, 'node_modules/katex/dist');
  const css = fs.readFileSync(path.join(katexDir, 'katex.min.css'), 'utf8')
    .replace(/url\(fonts\//g, 'url(file://' + katexDir + '/fonts/');
  const mermaid = 'file://' + path.join(here, 'node_modules/mermaid/dist/mermaid.min.js');
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>SdWa5 — Sound reinforcement</title>
<style>${css}
body{font:10.5pt/1.45 "DejaVu Serif",Georgia,serif;color:#111;margin:0}
h1{font:600 20pt/1.2 "DejaVu Sans",sans-serif;margin:0 0 12pt}
h2{font:600 13.5pt/1.25 "DejaVu Sans",sans-serif;margin:18pt 0 6pt;break-after:avoid}
h3,h4{font:600 11pt/1.3 "DejaVu Sans",sans-serif;margin:12pt 0 4pt;break-after:avoid}
.chapter{break-before:page}.chapter:first-child{break-before:auto}
table{border-collapse:collapse;margin:8pt 0;font-size:9pt;break-inside:auto}
th,td{border:0.5pt solid #999;padding:2pt 5pt;vertical-align:top}
th{background:#eee}tr{break-inside:avoid}
blockquote{margin:8pt 0;padding:4pt 10pt;border-left:3pt solid #c90;background:#fff8e6;font-size:9.5pt}
code{font:9pt "DejaVu Sans Mono",monospace;background:#f3f3f3;padding:0 2pt}
pre{background:#f6f6f6;padding:6pt;font-size:8.5pt;white-space:pre-wrap}
pre.mermaid{background:none;text-align:center;break-inside:avoid}
a{color:#0645ad;text-decoration:none}
.katex-display{margin:6pt 0}
.built{font:8pt "DejaVu Sans",sans-serif;color:#666}
</style></head><body>
<p class="built">Built ${built} from github.com/SdWa5/docs. The Markdown pages there are the current version.</p>
${body}
<script src="${mermaid}"></script>
<script>mermaid.initialize({startOnLoad:false,theme:'neutral',flowchart:{htmlLabels:false}});
mermaid.run({querySelector:'pre.mermaid'}).then(()=>{document.body.dataset.done='ok'},
  e=>{document.body.dataset.done='error: '+e});</script>
</body></html>`;
}

/**
 * Renders every file of the handbook into a web page of its own and returns the pages as [name, html] in reading
 * order. `diagram` turns the source of a Mermaid diagram into HTML. The pages expect site.css, KaTeX's stylesheet in
 * katex/ and the PDF beside them.
 */
export function renderPages({ repo = repoRoot, diagram }) {
  const chapters = sourceFiles(repo).map(([id, file]) => ({
    id,
    file,
    page: id === 'ch00' ? 'index.html' : path.basename(file, '.md') + '.html',
    title: id === 'ch00' ? 'Contents' : fs.readFileSync(file, 'utf8').match(/^# (.+)$/m)[1],
  }));
  const pageOf = Object.fromEntries(chapters.map(c => [path.basename(c.file), c.page]));

  return chapters.map((chapter, i) => {
    const body = renderFile(chapter.file, {
      id: heading => heading,
      href: href => pageHref(href, chapter.id, pageOf),
      diagram,
    });
    const sections = [...body.matchAll(/<h2 id="([^"]+)">(.*?)<\/h2>/g)]
      .map(([, id, title]) => `<li><a href="#${id}">${title}</a></li>`).join('\n');
    const list = chapters.map(c => c === chapter
      ? `<li><a href="${c.page}" aria-current="page">${escapeHtml(c.title)}</a>\n<ul>\n${sections}\n</ul></li>`
      : `<li><a href="${c.page}">${escapeHtml(c.title)}</a></li>`).join('\n');
    const [previous, next] = [chapters[i - 1], chapters[i + 1]];

    return [chapter.page, `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="dark">
<title>${escapeHtml(chapter.title)} – SdWa5 Sound reinforcement</title>
<link rel="stylesheet" href="katex/katex.min.css">
<link rel="stylesheet" href="site.css">
</head>
<body>
<nav class="book">
<a href="../">SdWa5 docs</a>
<details>
<summary>Sound reinforcement</summary>
<ul>
${list}
</ul>
</details>
</nav>
<main>
${body}
<nav class="pager">
${previous ? `<a href="${previous.page}" rel="prev">← ${escapeHtml(previous.title)}</a>` : '<span></span>'}
${next ? `<a href="${next.page}" rel="next">${escapeHtml(next.title)} →</a>` : ''}
</nav>
<footer>
<a href="${repository + path.relative(repo, chapter.file)}">Source on GitHub</a> ·
<a href="sdwa5-sound-reinforcement.pdf">The book as PDF</a> ·
SdWa5, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>
</footer>
</main>
</body>
</html>
`];
  });
}
