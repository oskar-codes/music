/*
 * Ties the built pages together. Runs once on all of out/music, after cmark-gfm:
 *
 * - gives every heading an id
 * - sets the title of every page
 * - numbers the chapters, following the parts and the order of src/chapters.json
 * - adds the previous/next navigation at the bottom of each chapter
 * - fills <div class="toc"></div> with the table of contents
 * - fills <p class="last-updated"></p> with the date of the build
 * - warns about broken internal links
 */

import { existsSync, readdirSync, readFileSync, writeFileSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(root, 'out/music');

// Title of the front page, also shown after the title of all other pages
const siteName = 'Music theory';

const fail = message => {
  console.error(`Error: ${message}`);
  process.exit(1);
};

const decode = html => html
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&');

// Same rule as in template/processing/main.js, which uses it for glossary entries
const slugify = text => text.toLowerCase().replace(/ /g, '-').replace(/[^a-z0-9-]/g, '');

const toRoman = number => {
  const numerals = [[100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
  let roman = '';
  for (const [value, numeral] of numerals) {
    while (number >= value) {
      roman += numeral;
      number -= value;
    }
  }
  return roman;
};

// Set heading ids, and list the headings of the page
const readPage = path => {
  const headings = [];
  const usedIds = new Set();

  const html = readFileSync(join(outDir, path), 'utf8').replace(/<h([1-6])>(.*?)<\/h\1>/gs, (_, level, content) => {
    // The title is reused inside links, so it can't contain links or footnotes itself
    const title = content.replace(/<sup class="footnote-ref">.*?<\/sup>/gs, '').replace(/<\/?a\b[^>]*>/g, '');

    const slug = slugify(decode(title.replace(/<[^>]+>/g, '')));
    let id = slug;
    for (let i = 1; usedIds.has(id); i++) id = `${slug}-${i}`;
    usedIds.add(id);

    headings.push({ level: Number(level), title, id });
    return `<h${level} id="${id}">${content}</h${level}>`;
  });

  return { path, html, headings };
};

// Nested list of links to the given headings
const renderHeadings = (headings, url) => {
  if (!headings.length) return '';

  let items = '';
  for (let i = 0; i < headings.length;) {
    const { level, title, id } = headings[i];
    let end = i + 1;
    while (end < headings.length && headings[end].level > level) end++;
    items += `<li><a href="${url}#${id}">${title}</a>${renderHeadings(headings.slice(i + 1, end), url)}</li>\n`;
    i = end;
  }
  return `\n<ul>\n${items}</ul>\n`;
};

const pages = new Map(
  readdirSync(join(root, 'src'), { recursive: true })
    .filter(file => file.endsWith('.md'))
    .map(file => file.replaceAll('\\', '/').replace(/\.md$/, '.html'))
    .sort()
    .map(path => [path, readPage(path)])
);

// Page titles, shown in browser tabs and search results
for (const page of pages.values()) {
  const heading = page.headings.find(({ level }) => level === 1);
  const title = heading && page.path !== 'index.html' ? `${heading.title.replace(/<[^>]+>/g, '')} - ${siteName}` : siteName;
  page.html = page.html.replace('<title></title>', () => `<title>${title}</title>`);
}

// Number the chapters. The numbering continues from one part to the next.
const parts = JSON.parse(readFileSync(join(root, 'src/chapters.json'), 'utf8'));

const chapters = parts.flatMap(part => part.chapters).map((name, i) => {
  const page = pages.get(`${name}/index.html`);
  if (!page) fail(`src/chapters.json lists "${name}", but src/${name}/index.md doesn't exist.`);

  const heading = page.headings.find(({ level }) => level === 1);
  if (!heading) fail(`src/${name}/index.md needs a "# Title".`);

  const number = `${toRoman(i + 1)}. `;
  page.html = page.html.replace(/<h1 id="[^"]*">/, tag => tag + number);

  return { name, page, title: number + heading.title, headings: page.headings.filter(({ level }) => level > 1) };
});

// Bottom navigation
chapters.forEach(({ page }, i) => {
  const previous = chapters[i - 1];
  const next = chapters[i + 1];
  const nav = `
<nav class="bottom-bar">
  <div>${previous ? `<a href="../${previous.name}/">$\\leftarrow$ ${previous.title}</a>` : ''}</div>
  <div><a href="../">Front page</a> · <a href="../glossary/">Glossary</a></div>
  <div>${next ? `<a href="../${next.name}/">${next.title} $\\rightarrow$</a>` : ''}</div>
</nav>
`;
  const end = page.html.lastIndexOf('</body>');
  page.html = page.html.slice(0, end) + nav + page.html.slice(end);
});

// Table of contents
const renderChapter = ({ name, title, headings }) =>
  `<h3><a href="${name}/">${title}</a></h3>${renderHeadings(headings, `${name}/`)}`;

const toc = parts.map((part, i) => {
  const partChapters = chapters.filter(({ name }) => part.chapters.includes(name));
  return `
  <details ${i === 0 ? 'open' : ''}>
    <summary>
      <h2>Part ${i + 1}: ${part.part}</h2>
    </summary>
    ${partChapters.map(renderChapter).join('\n')}
  </details>`;
}).join('\n');

const index = pages.get('index.html');
index.html = index.html.replace('<div class="toc"></div>', () => `<div class="toc">${toc}</div>`);

// Last updated date
const today = new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' });
index.html = index.html.replace('<p class="last-updated"></p>', () => `<p class="last-updated">Last updated on ${today}</p>`);

for (const { path, html } of pages.values()) {
  writeFileSync(join(outDir, path), html);
}

// Check internal links
const idsOf = new Map();
for (const { path, html } of pages.values()) {
  const ids = new Set([...html.matchAll(/\sid="([^"]*)"/g)].map(match => match[1]));

  // Glossary entries are only added in the browser
  if (html.includes('<div class="glossary">')) {
    for (const { name } of JSON.parse(readFileSync(join(outDir, 'data/glossary.json'), 'utf8'))) {
      ids.add(slugify(name)).add(slugify(name[0]));
    }
  }
  idsOf.set(path, ids);
}

const base = 'http://site/music/';
for (const { path, html } of pages.values()) {
  for (const [, rawHref] of html.matchAll(/<a\b[^>]*?\shref="([^"]*)"/g)) {
    const href = decode(rawHref);
    // main.js does the same replacements in the browser
    const url = new URL(href.replace('index.md', '').replace('.md', '.html'), base + path);
    if (url.host !== 'site') continue;

    // Look among the pages first, since disk access is slow in WSL
    const target = url.href.startsWith(base) ? decodeURIComponent(url.pathname.slice('/music/'.length)) : null;
    const page = target !== null && [target, join(target, 'index.html').replaceAll('\\', '/')].find(path => pages.has(path));
    const id = decodeURIComponent(url.hash.slice(1));

    const works = page ? !id || idsOf.get(page).has(id) : target !== null && existsSync(join(outDir, target));
    if (!works) {
      console.warn(`Warning: broken link in src/${path.replace(/\.html$/, '.md')}: ${href}`);
    }
  }
}
