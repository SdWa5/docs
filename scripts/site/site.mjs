// Builds the pages of docs.sdwa5.org from catalog.mjs and the Markdown files it names: the handbook, the build plans,
// the manuals, the index, the pages of the groups and the 404 page. Nothing is written here. build-site.mjs writes what
// buildSite() returns, and the tests check it without a browser.
import fs from 'node:fs';
import path from 'node:path';
import MarkdownIt from 'markdown-it';
import { groups, home, leftOut, menu, origin, repositories } from './catalog.mjs';
import { renderFile, repoRoot, sourceFiles, textOf } from './render.mjs';

const { escapeHtml } = new MarkdownIt().utils;
const handbook = '/sound-reinforcement/';
const rigSource = 'sdwa5-dsp/docs';
const pictures = ['.png', '.jpg', '.jpeg', '.webp'];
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
    const pages = (group.pages ?? []).map(page => ({ ...entryOf(page), file: path.join(repo, page.file) }));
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
      description: html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '',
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
    const isBelow = shelf.pages.some(other => other !== page && other.path !== shelf.path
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

/** Cards for pages, each with its picture when it has one and with links to the pages below it. */
function cards(pages, heading) {
  return `<ul class="cards">\n${pages.map(page => `<li>
${page.picture ? `<img src="${page.picture}" alt="" loading="lazy">\n` : ''}<${heading}>${
    link(page.path, page.name)}</${heading}>
<p>${page.description}</p>
${page.below?.length ? `${list(page.below.map(child => link(child.path, child.name)))}\n` : ''}</li>`)
    .join('\n')}\n</ul>\n`;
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

/** Puts a page into what every page has around its text: head, menu, search and footer. */
function layout(page, { side = '', main, notes }) {
  const { path: address, title, site = 'SdWa5', description, lang, picture, listed = true } = page;
  const english = lang ? ' lang="en"' : '';
  const url = origin + address;
  const head = [
    `<title>${title} – ${site}</title>`,
    `<meta name="description" content="${description}">`,
    listed ? `<link rel="canonical" href="${url}">` : '<meta name="robots" content="noindex">',
    '<meta property="og:type" content="website">',
    '<meta property="og:site_name" content="SdWa5 docs">',
    `<meta property="og:title" content="${title}">`,
    `<meta property="og:description" content="${description}">`,
    `<meta property="og:url" content="${url}">`,
    picture && `<meta property="og:image" content="${origin}${picture}">`,
    '<link rel="icon" href="/favicon.ico">',
    main.includes('class="katex"') && '<link rel="stylesheet" href="/katex/katex.min.css">',
    '<link rel="stylesheet" href="/pagefind/pagefind-component-ui.css">',
    '<link rel="stylesheet" href="/site.css">',
    '<script src="/pagefind/pagefind-component-ui.js" type="module"></script>',
  ].filter(Boolean);
  const entries = menu.map(entry =>
    link(entry.path, entry.name, address.startsWith(entry.path) ? ' aria-current="true"' : ''));

  return `<!doctype html>
<html lang="${lang ?? 'en'}" data-pf-theme="dark">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="dark">
${head.join('\n')}
</head>
<body>
<header${english} data-pagefind-ignore>
<a class="skip" href="#main">Skip to the text</a>
<a class="logo" href="/"><img src="/sdwa5-logo.webp" alt="SdWa5 docs" width="107" height="44"></a>
<nav aria-label="Main menu">
${entries.join('\n')}
</nav>
<pagefind-modal-trigger placeholder="Search"></pagefind-modal-trigger>
<a href="https://sdwa5.org/">sdwa5.org</a>
</header>
${side}<main id="main"${side ? '' : ' class="wide"'}>
${main}</main>
<footer${english} data-pagefind-ignore>
<p>${notes.join(' · ')}</p>
<p><a href="https://sdwa5.org/">sdwa5.org</a> · <a href="https://sdwa5.org/Impressum/">Impressum</a> ·
<a href="https://sdwa5.org/Datenschutz/">Datenschutz</a> · <a href="https://github.com/SdWa5">GitHub</a></p>
</footer>
<pagefind-modal></pagefind-modal>
</body>
</html>
`;
}

/**
 * Returns the function that maps a link or picture of a page to its target: the page that shows the file, a copy next
 * to the page, or GitHub. `addressOf` knows the pages, `copies` collects the files to copy. A link to a file that does
 * not exist ends the build.
 */
export function linkResolver({ repo, addressOf, copies }) {
  const copy = (page, file, name) => {
    const address = page.path.replace(/[^/]*$/, name);
    if ((copies.get(address) ?? file) !== file) throw new Error(`${address} would come from two files`);
    copies.set(address, file);
    return encodeURI(address);
  };

  return (page, href, token) => {
    if (/^([a-z][a-z\d+.-]*:|#)/i.test(href)) return href;
    const [relative, hash = ''] = href.split(/(?=#)/);
    const file = path.resolve(path.dirname(page.file), decodeURIComponent(relative));
    if (!fs.existsSync(file)) throw new Error(`${path.relative(repo, page.file)}: ${href} leads nowhere`);

    const { name, base, ext } = path.parse(file);
    const extension = ext.toLowerCase();
    if (addressOf(file)) return addressOf(file) + hash;
    if (pictures.includes(extension)) return copy(page, file, `${name}.webp`);
    if (!downloads.includes(extension)) return github(repo, file) + hash;
    if (extension !== '.pdf') token.attrSet('download', '');
    return copy(page, file, base);
  };
}

/**
 * Builds the site. `pages` maps the address of every page to its HTML, and `copies` the address of every picture and
 * download to its source, where a picture becomes WebP. `searchable` lists the pages the search covers as
 * [address, html], those of SdWa5/dsp included. `diagram` turns the source of a Mermaid diagram into HTML.
 */
export function buildSite({ repo = repoRoot, diagram }) {
  const sources = sourcePages(repo);
  const rig = rigPages(repo);
  const pageOf = new Map(sources.map(page => [page.file, page.path]));
  const pages = new Map();
  const copies = new Map();

  /** The page a file is shown on, if it is. A text of SdWa5/dsp may be the source of a page of the same name there. */
  const addressOf = file => pageOf.get(file) ?? (path.dirname(file) === path.join(repo, rigSource)
    ? rig.get(path.parse(file).name)?.path : undefined);

  const resolve = linkResolver({ repo, addressOf, copies });

  for (const page of sources) {
    const html = renderFile(page.file, {
      id: slug => slug,
      href: (href, token) => resolve(page, href, token),
      diagram,
    });
    page.body = path.basename(page.file) === 'README.md'
      ? html.replace(/(<h1[^>]*>).*?(?=<\/h1>)/s, (_, start) => start + page.name) : html;
    page.description ??= summary(html);
    // The picture that opens a page also stands on its card.
    page.picture = html.split('<h2')[0].match(/<img src="([^"]+)"/)?.[1];

    const { repository } = origins(repo, page.file);
    pages.set(page.path, layout(page, {
      side: sideMenu(page),
      main: page.body + pager(page),
      notes: [
        link(github(repo, page.file), 'Source on GitHub'),
        link(`https://github.com/SdWa5/${repository.name}/blob/main/${repository.licenceFile}`,
          `SdWa5, ${repository.licence}`),
      ],
    }));
  }

  // The index shows the pages directly below a group, and the page of the group also the ones below those.
  const notes = [link(github(repo, path.join(repo, 'scripts/site/catalog.mjs')), 'Source on GitHub')];
  const sections = groups.map(group => {
    const { path: address, name, description } = entryOf(group);
    const own = sources.filter(page => group.pages?.some(entry => entry.path === page.path));
    const below = page => own.filter(other => other !== page && other.path.startsWith(page.path));
    const top = own.filter(page => !own.some(other => below(other).includes(page)));
    const entries = [...top, ...(group.rig ?? []).map(page => rig.get(page)), ...(group.links ?? []).map(entryOf)];
    const others = group.rig ? [...rig.values()].filter(page => !entries.includes(page))
      .sort((a, b) => b.listed - a.listed) : [];

    if (address) {
      pages.set(address, layout({ ...entryOf(group), picture: top.find(page => page.picture)?.picture }, {
        main: `<h1>${name}</h1>\n<p class="lead">${description}</p>\n`
          + cards(entries.map(page => ({ ...page, below: page.file ? below(page) : [] })), 'h2'),
        notes,
      }));
    }
    return `<section>
<h2>${address ? link(address, name) : name}</h2>
${cards(entries, 'h3')}${others.length
    ? `<p>Rigs and sessions: ${others.map(page => link(page.path, page.name)).join(' · ')}</p>\n` : ''}</section>
`;
  });

  const { name, lead } = entryOf(home);
  pages.set(home.path, layout(entryOf(home), {
    main: `<h1>${name}</h1>
<p class="lead">${lead}</p>
<pagefind-modal-trigger placeholder="Search all docs"></pagefind-modal-trigger>
${sections.join('')}<section>
<h2>More on GitHub</h2>
<p>How our servers, tools and models work inside stays in the repositories.</p>
${moreOnGitHub(repo, addressOf)}
</section>
`,
    notes,
  }));

  const addresses = [...pages.keys(), ...[...rig.values()].filter(page => page.listed).map(page => page.path)];
  const searchable = [...pages, ...[...rig.values()].map(page => [page.path, page.html])];

  pages.set('/404.html', layout({
    path: '/404.html', title: 'Page not found', description: 'There is no page at this address.', listed: false,
  }, {
    main: `<h1>Page not found</h1>
<p class="lead">There is no page at this address. The <a href="/">index</a> lists all of them.</p>
<pagefind-modal-trigger placeholder="Search all docs"></pagefind-modal-trigger>
`,
    notes,
  }));

  return {
    pages,
    copies,
    searchable,
    robots: `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`,
    sitemap: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${addresses.map(address => `<url><loc>${origin}${address}</loc></url>`).join('\n')}
</urlset>
`,
  };
}
