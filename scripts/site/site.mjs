// Builds the pages of sdwa5.org/docs/ from catalog.mjs and the Markdown files it names: the handbook, the build plans,
// the manuals, the index and the pages of the groups. Nothing is written here. build-site.mjs writes what buildSite()
// returns, and the tests check it without a browser.
import fs from 'node:fs';
import path from 'node:path';
import MarkdownIt from 'markdown-it';
import { groups, home, leftOut, origin, repositories } from './catalog.mjs';
import { renderFile, repoRoot, sourceFiles, textOf } from './render.mjs';

const { escapeHtml } = new MarkdownIt().utils;
const handbook = '/sound-reinforcement/';
export const rigSource = 'sdwa5-dsp/docs';
const pictures = ['.png', '.jpg', '.jpeg', '.webp', '.svg'];
const downloads = ['.pdf', '.glb', '.blend', '.stl', '.obj', '.x', '.fcstd', '.xlsx', '.csv'];

/** File that an address of the site, such as /software/ or /dsp/wiring.html, is served from. */
export const outputPath = address => address.slice(1) + (address.endsWith('/') ? 'index.html' : '');

const link = (address, text, attributes = '') => `<a href="${address}"${attributes}>${text}</a>`;
const list = (items, lang) =>
  `<ul${lang ? ` lang="${lang}"` : ''}>\n${items.map(item => `<li>${item}</li>`).join('\n')}\n</ul>`;

/** An entry of the catalogue with its texts as HTML, the form in which all texts are kept below. */
function entryOf(entry) {
  const texts = ['name', 'lead', 'title', 'description'].filter(key => entry[key]);
  return { ...entry, ...Object.fromEntries(texts.map(key => [key, escapeHtml(entry[key])])) };
}

/** The repository a file belongs to, and the path of the file in it. */
function origins(repo, file) {
  const inside = path.relative(repo, file);
  const repository = repositories.find(({ folder }) => folder && `${inside}/`.startsWith(`${folder}/`))
    ?? repositories.find(({ folder }) => !folder);
  return { repository, inside: path.relative(repository.folder, inside) };
}

/** Address of a file or folder of one of our repositories on GitHub. */
function github(repo, file) {
  const { repository, inside } = origins(repo, file);
  const kind = fs.statSync(file).isDirectory() ? 'tree' : 'blob';
  return `https://github.com/SdWa5/${repository.name}/${kind}/main/${inside}`;
}

/**
 * Lists every page that comes from a Markdown file. `shelf` is what the menu beside the text shows: the page of the
 * group and the pages in it, or the whole book for the handbook and its chapters.
 */
function sourcePages(repo) {
  const all = [];
  for (const group of groups) {
    const pages = (group.pages ?? []).filter(page => page.file)
      .map(page => ({ ...entryOf(page), file: path.join(repo, page.file) }));
    const shelf = { ...entryOf(group), pages: group.path ? [entryOf(group), ...pages] : pages };
    pages.forEach(page => { page.shelf = shelf; });
    for (const page of pages) {
      all.push(page);
      if (!page.chapters) continue;
      const chapters = sourceFiles(repo).slice(1).map(([, file]) => {
        const name = escapeHtml(fs.readFileSync(file, 'utf8').match(/^# (.+)$/m)[1]);
        return {
          path: `${handbook}${path.basename(file, '.md')}.html`,
          file, name, title: name, site: 'SdWa5 Sound reinforcement',
        };
      });
      const book = { name: page.name, path: page.path, pages: [page, ...chapters] };
      book.pages.forEach(part => { part.shelf = book; });
      all.push(...chapters);
    }
  }
  return all;
}

/** The pages of SdWa5/dsp by name. They are served from that repository, so their texts are read from the pages. */
function rigPages(repo) {
  const names = fs.readdirSync(path.join(repo, rigSource)).filter(file => file.endsWith('.html'))
    .map(file => path.basename(file, '.html'));
  return new Map(names.map(name => {
    const html = fs.readFileSync(path.join(repo, rigSource, `${name}.html`), 'utf8');
    return [name, {
      path: `/dsp/${name}.html`,
      html,
      name: html.match(/<h1[^>]*>(.*?)<\/h1>/s)[1],
      listed: !html.includes('<meta name="robots" content="noindex"'),
    }];
  }));
}

/** The first paragraph of a text, at most 160 characters of it. Quotes, such as draft marks, are skipped. */
function summary(body) {
  const paragraph = body.replace(/<blockquote>.*?<\/blockquote>/gs, '').match(/<p>(.*?)<\/p>/s)[1];
  const text = textOf(paragraph).replace(/\s+/g, ' ');
  return text.length <= 160 ? text : text.slice(0, 160).replace(/\s+\S*$/, '…');
}

/** The menu beside a text: the pages of its shelf, and below the current one its sections. */
function sideMenu({ shelf, path: address, body, lang }) {
  const sections = [...body.matchAll(/<h2 id="([^"]+)">(.*?)<\/h2>/gs)]
    .map(([, id, title]) => link(`#${id}`, title.replace(/<\/?a\b[^>]*>/g, '')));
  const items = shelf.pages.map(page => {
    const name = page.path === shelf.path ? 'Contents' : page.name;
    const isBelow = !page.card && shelf.pages.some(other => other !== page && other.path !== shelf.path
      && page.path.startsWith(other.path));
    const entry = page.path === address
      ? link(page.path, name, ' aria-current="page"') + (sections.length ? `\n${list(sections, lang)}\n` : '')
      : link(page.path, name);
    return isBelow ? `<div>${entry}</div>` : entry;
  });
  if (shelf.path === handbook) items.push(link(`${handbook}sdwa5-sound-reinforcement.pdf`, 'The book as PDF'));

  return `<nav class="side" aria-label="${shelf.name}"${lang ? ' lang="en"' : ''} data-pagefind-ignore>
<details>
<summary>${shelf.name}</summary>
${list(items)}
</details>
</nav>
`;
}

/** Links to the pages before and after this one on its shelf. */
function pager({ shelf, path: address }) {
  const at = shelf.pages.findIndex(page => page.path === address);
  const [previous, next] = [shelf.pages[at - 1], shelf.pages[at + 1]];
  if (!previous && !next) return '';

  return `<nav class="pager" aria-label="Previous and next page" data-pagefind-ignore>
${previous ? link(previous.path, `← ${previous.name}`, ' rel="prev"') : '<span></span>'}
${next ? link(next.path, `${next.name} →`, ' rel="next"') : ''}
</nav>
`;
}

/** Puts a picture that has a twin on a light ground there twice. site.css shows the one that fits. */
export const withTwins = (html, exists) =>
  html.replace(/<img (src="([^"]+)(\.webp|\.svg)"[^>]*)>/g, (image, attributes, name, ext) =>
    exists(decodeURI(`${name}-light${ext}`))
      ? `<img class="dark-only" ${attributes}><img class="light-only" ${attributes.replace(ext, `-light${ext}`)}>`
      : image);

/**
 * Writes the size of each picture into the page. Without it the page grows while the pictures load, and a link to a
 * heading ends somewhere above it. `sizes` maps the address of a picture to its width and height.
 */
export const withSizes = (html, page, sizes) =>
  html.replace(/<img (?=[^>]*?src="([^"]+)")/g, (image, source) => {
    const size = sizes.get(decodeURI(new URL(source, origin + page).href.slice(origin.length)));
    return size ? `<img width="${size[0]}" height="${size[1]}" ` : image;
  });

/**
 * Gives all pictures of a page that opens with several of them one place at its top. Those of the text stay there as
 * well. site.css shows all of them small, and the chosen one also large with the line that says what it is. Firefox
 * would remember the choice when the page is loaded again, so autocomplete is off.
 */
export const withSlides = html =>
  html.replace(/(<\/h1>\n)<p>(?:<img [^>]*>\s*){2,}<\/p>/, (_, heading) =>
    `${heading}<div class="slides" role="radiogroup" aria-label="Pictures">\n${html.match(/<img [^>]*>/g)
      .map((picture, at) => `<label><input type="radio" name="picture" autocomplete="off"${at ? '' : ' checked'}>${picture}</label>`
        + `<figure>${picture}<figcaption aria-hidden="true">${picture.match(/alt="([^"]*)"/)[1]}</figcaption></figure>`)
      .join('\n')}\n</div>`);

/** Cards for pages, each with its picture when it has one and with links to the pages below it. */
function cards(pages, heading) {
  return `<ul class="cards">\n${pages.map(page => `<li>
${page.picture ? `<img src="${page.picture}" alt="" loading="lazy">\n` : ''}<${heading}>${
    link(page.path, page.name)}</${heading}>
<p>${page.description}</p>
${page.below?.length ? `${list(page.below.map(child => link(child.path, child.name)))}\n` : ''}</li>`)
    .join('\n')}\n</ul>\n`;
}

/** The pages of the sound system: links to the main ones, and one line for the rest. */
function rigLinks(main, others) {
  const links = pages => pages.map(page => link(page.path, page.name));

  return `${list(links(main)).replace('<ul>', '<ul class="links">')}
<p>Rigs and sessions: ${links(others).join(' · ')}</p>
`;
}

/** Per repository every README.md and docs/ text that has no page here. */
function moreOnGitHub(repo, hasPage) {
  return repositories.map(({ folder, name, about }) => {
    const root = path.join(repo, folder);
    const docs = path.join(root, 'docs');
    const texts = fs.existsSync(docs)
      ? fs.readdirSync(docs, { recursive: true }).filter(file => file.endsWith('.md')).sort() : [];
    const links = ['README.md', ...texts.map(file => path.join('docs', file))].map(file => path.join(root, file))
      .filter(file => !hasPage(file) && !leftOut.includes(path.basename(file)))
      .map(file => {
        const title = fs.readFileSync(file, 'utf8').match(/^# (.+)$/m)?.[1] ?? path.basename(file);
        return link(github(repo, file), escapeHtml(title.replace(/[`*]/g, '')));
      });

    return `<details>
<summary>${name} <span>${about}</span></summary>
${list([link(`https://github.com/SdWa5/${name}`, `Repository SdWa5/${name}`), ...links])}
</details>`;
  }).join('\n');
}

/** The way from the index to a page, over the pages whose address its own starts with, or only its group. */
function trail({ path: address, card, shelf }, names) {
  const above = [...names]
    .filter(([other]) => address !== other && (card ? shelf.path : address).startsWith(other))
    .sort(([a], [b]) => a.length - b.length);
  if (!above.length) return '';

  return `<nav class="trail" aria-label="You are here" lang="en" data-pagefind-ignore>${
    above.map(([other, name]) => link(other, name)).join(' › ')}</nav>\n`;
}

/** Address of a picture for the preview of a link. A chat app shows no SVG there, so the build draws it as WebP. */
const preview = picture => picture.replace(/\.svg$/, '.webp');

/** Address of a page or file as seen from another page, which holds below /docs/ and /de/docs/ alike. */
export function relative(from, to) {
  const way = path.posix.relative(path.posix.dirname(`${from}index`), to);
  return (way || '.') + (to.endsWith('/') ? '/' : '');
}

/**
 * Puts a text into a page of its own. The shop shows the body of that page in its frame (DocsController in SdWa5/vps),
 * so there is no menu here. Visitors get the page itself only while the shop is down.
 */
function layout(page, { side = '', main, notes, names }) {
  const { path: address, title, site = 'SdWa5', description, lang = 'en', picture, listed = true } = page;
  const url = origin + address;
  const head = [
    `<title>${title} – ${site}</title>`,
    `<meta name="description" content="${description}">`,
    listed ? `<link rel="canonical" href="${url}">` : '<meta name="robots" content="noindex">',
    '<meta property="og:type" content="website">',
    `<meta property="og:title" content="${title}">`,
    `<meta property="og:description" content="${description}">`,
    `<meta property="og:url" content="${url}">`,
    picture && `<meta property="og:image" content="${origin}${preview(picture)}">`,
    main.includes('class="katex"') && '<link rel="stylesheet" href="/katex/katex.min.css">',
    '<link rel="stylesheet" href="/site.css">',
  ].filter(Boolean);

  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${head.join('\n')}
</head>
<body class="sdwa5-docs" lang="${lang}">
${side}<div class="text${side ? '' : ' wide'}">
${trail(page, names)}${main}<p class="notes" lang="en" data-pagefind-ignore>${notes.join(' · ')}</p>
</div>
</body>
</html>
`.replace(/(href|src)="(\/[^"#]*)/g, (_, attribute, target) => `${attribute}="${relative(address, target)}`);
}

/**
 * Returns the function that maps a link or picture of a page to its target: the page that shows the file, a copy next
 * to the page, or GitHub. `addressOf` knows the pages, `copies` collects the files to copy, with a picture also its
 * twin on a light ground, `<name>-light`. An SVG without a twin is a drawing, dark lines on white. A link to a file that
 * does not exist ends the build.
 */
export function linkResolver({ repo, addressOf, copies }) {
  const copy = (page, file, name) => {
    const address = page.path.replace(/[^/]*$/, name);
    if ((copies.get(address) ?? file) !== file) throw new Error(`${address} would come from two files`);
    copies.set(address, file);
    return encodeURI(address);
  };

  return (page, href, token) => {
    if (href.startsWith(`${origin}/`)) return href.slice(origin.length);
    if (/^([a-z][a-z\d+.-]*:|#)/i.test(href)) return href;
    const [relative, hash = ''] = href.split(/(?=#)/);
    const file = path.resolve(path.dirname(page.file), decodeURIComponent(relative));
    if (!fs.existsSync(file)) throw new Error(`${path.relative(repo, page.file)}: ${href} leads nowhere`);

    const { name, base, ext } = path.parse(file);
    const extension = ext.toLowerCase();
    if (addressOf(file)) return addressOf(file) + hash;
    if (pictures.includes(extension)) {
      const twin = path.join(path.dirname(file), `${name}-light${ext}`);
      const end = extension === '.svg' ? extension : '.webp';
      if (fs.existsSync(twin)) copy(page, twin, `${name}-light${end}`);
      else if (page.drawings || end === '.svg') token.attrSet('class', 'graph');
      return copy(page, file, name + end);
    }
    if (!downloads.includes(extension)) return github(repo, file) + hash;
    if (extension !== '.pdf') token.attrSet('download', '');
    return copy(page, file, base);
  };
}

/**
 * Builds the site. `pages` maps the address of every page to its HTML, and `copies` the address of every picture and
 * download to its source, which becomes WebP where the address ends so. `searchable` lists the pages the search covers
 * as [address, html], those of SdWa5/dsp included. `diagram` turns the source of a Mermaid diagram into HTML.
 */
export function buildSite({ repo = repoRoot, diagram }) {
  const sources = sourcePages(repo);
  const rig = rigPages(repo);
  const pageOf = new Map(sources.map(page => [page.file, page.path]));
  const pages = new Map();
  const copies = new Map();
  const names = new Map([[home.path, 'Docs'], ...[...groups.filter(group => group.path).map(entryOf), ...sources]
    .map(page => [page.path, page.name])]);

  /** The page a file is shown on, if it is. A text of SdWa5/dsp may be the source of a page of the same name there. */
  const addressOf = file => pageOf.get(file) ?? (path.dirname(file) === path.join(repo, rigSource)
    ? rig.get(path.parse(file).name)?.path : undefined);

  /** A picture is a copy next to its page or a graph of SdWa5/dsp, which the server takes from that repository. */
  const exists = address => copies.has(address)
    || (address.startsWith('/dsp/') && fs.existsSync(path.join(repo, rigSource, path.relative('/dsp', address))));

  const resolve = linkResolver({ repo, addressOf, copies });
  const add = (page, { main, ...parts }) =>
    pages.set(page.path, layout(page, { ...parts, main: withTwins(main, exists), names }));

  for (const page of sources) {
    const html = renderFile(page.file, {
      id: slug => slug,
      href: (href, token) => resolve(page, href, token),
      diagram,
    });
    page.body = path.basename(page.file) === 'README.md'
      ? html.replace(/(<h1[^>]*>).*?(?=<\/h1>)/s, (_, start) => start + page.name) : html;
    page.description ??= summary(html);
    // The picture that opens a page also stands on its card and in the preview of a link to the page.
    page.picture = html.split('<h2')[0].match(/<img src="([^"]+)"/)?.[1];
    if (page.picture?.endsWith('.svg')) copies.set(preview(page.picture), copies.get(page.picture));

    const { repository } = origins(repo, page.file);
    add(page, {
      side: sideMenu(page),
      main: withSlides(page.body) + pager(page),
      notes: [
        link(github(repo, page.file), 'Source on GitHub'),
        link(`https://github.com/SdWa5/${repository.name}/blob/main/${repository.licenceFile}`,
          `SdWa5, ${repository.licence}`),
      ],
    });
  }

  // The index shows the pages directly below a group, and the page of the group also the ones below those.
  const notes = [link(github(repo, path.join(repo, 'scripts/site/catalog.mjs')), 'Source on GitHub')];
  const sections = groups.map(group => {
    const { path: address, name, description } = entryOf(group);
    const own = (group.pages ?? []).map(entry => sources.find(page => page.path === entry.path) ?? entryOf(entry));
    const below = page => own.filter(other => other !== page && !other.card && other.path.startsWith(page.path));
    const top = own.filter(page => !own.some(other => below(other).includes(page)));
    const entries = [...(group.rig ?? []).map(page => rig.get(page)), ...top];
    const others = [...rig.values()].filter(page => !entries.includes(page)).sort((a, b) => b.listed - a.listed);

    if (address) {
      add({ ...entryOf(group), picture: top.find(page => page.picture)?.picture }, {
        main: `<h1>${name}</h1>\n<p class="lead">${description}</p>\n`
          + cards(entries.map(page => ({ ...page, below: below(page) })), 'h2'),
        notes,
      });
    }
    return `<section>
<h2>${address ? link(address, name) : name}</h2>
${group.rig ? rigLinks(entries, others) : cards(entries, 'h3')}</section>
`;
  });

  const { name, lead } = entryOf(home);
  add(entryOf(home), {
    main: `<h1>${name}</h1>
<p class="lead">${lead}</p>
<pagefind-modal-trigger></pagefind-modal-trigger>
<div class="first">
${sections.slice(0, 2).join('')}</div>
${sections.slice(2).join('')}<section>
<h2>More on GitHub</h2>
<p>How our servers, tools and models work inside stays in the repositories.</p>
${moreOnGitHub(repo, addressOf)}
</section>
`,
    notes,
  });

  const addresses = [...pages.keys(), ...[...rig.values()].filter(page => page.listed).map(page => page.path)];
  const searchable = [...pages, ...[...rig.values()].map(page => [page.path, page.html])];

  return {
    pages,
    copies,
    searchable,
    sitemap: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${addresses.map(address => `<url><loc>${origin}${address}</loc></url>`).join('\n')}
</urlset>
`,
  };
}
