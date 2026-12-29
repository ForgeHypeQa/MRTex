#!/usr/bin/env node
// Static site build for M.R. TEX.  No dependencies: `node tools/build.mjs`
//
//   src/data/*.json      content (machines, parts, stock list, contact details)
//   src/templates/*.mjs  page templates
//   src/css/*.css        styles, joined in file-name order into assets/css/site.css
//   src/js/*.js          browser scripts, copied to assets/js/
//   public/              copied as-is (images, fonts, icons)
//
// Output goes to dist/, which is what gets deployed.

import { createHash } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { layout } from '../src/templates/layout.mjs';
import { home } from '../src/templates/home.mjs';
import { machinesIndex, machinePage } from '../src/templates/machines.mjs';
import { partsIndex, productPage } from '../src/templates/parts.mjs';
import { servicesPage, aboutPage, contactPage, privacyPage, notFoundPage } from '../src/templates/pages.mjs';
import { slugify } from '../src/templates/helpers.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SRC = join(ROOT, 'src');
const PUBLIC = join(ROOT, 'public');
const DIST = join(ROOT, 'dist');

const readJson = (name) => JSON.parse(readFileSync(join(SRC, 'data', name), 'utf8'));

// ---------------------------------------------------------------- data
const site = readJson('site.json');
// The public address can also come from the host, so previews and production both get correct links.
site.siteUrl = (
  process.env.SITE_URL ||
  site.siteUrl ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : '')
).replace(/\/+$/, '');

const data = {
  machines: readJson('machines.json'),
  products: readJson('products.json'),
  stock: readJson('stock.json'),
  services: readJson('services.json'),
  videos: readJson('videos.json'),
};
for (const machine of data.machines.machines) machine.familySlug = slugify(machine.family);

const check = (condition, message) => {
  if (!condition) throw new Error(`Data check failed: ${message}`);
};
const unique = (list, label) => check(new Set(list).size === list.length, `duplicate ${label}`);
unique(data.machines.machines.map((m) => m.slug), 'machine slug');
unique(data.products.products.map((p) => p.slug), 'product slug');
unique(data.stock.items.map((i) => i.ref), 'stock reference');
for (const m of data.machines.machines) {
  check(data.machines.families.some((f) => f.name === m.family), `machine "${m.name}" has unknown family "${m.family}"`);
  check(data.videos[m.video], `machine "${m.name}" points to a missing video`);
}
for (const p of data.products.products) check(data.products.groups.includes(p.group), `product "${p.name}" has unknown group`);
const sectionNames = data.stock.sections.map((s) => s.name);
for (const i of data.stock.items) check(sectionNames.includes(i.section), `stock ${i.ref} has unknown section "${i.section}"`);

// ---------------------------------------------------------------- assets
/** Width and height of a WebP file, read from its header. */
const webpSize = (file) => {
  const buf = readFileSync(file);
  const kind = buf.toString('ascii', 12, 16);
  if (kind === 'VP8 ') return { width: buf.readUInt16LE(26) & 0x3fff, height: buf.readUInt16LE(28) & 0x3fff };
  if (kind === 'VP8L') {
    const bits = buf.readUInt32LE(21);
    return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
  }
  if (kind === 'VP8X') return { width: buf.readUIntLE(24, 3) + 1, height: buf.readUIntLE(27, 3) + 1 };
  throw new Error(`Cannot read image size: ${file}`);
};
const sizes = new Map();
const imageSize = (file) => {
  if (!sizes.has(file)) {
    const path = join(PUBLIC, 'assets', 'img', file);
    check(existsSync(path), `missing image public/assets/img/${file}`);
    sizes.set(file, webpSize(path));
  }
  return sizes.get(file);
};

const cssFiles = readdirSync(join(SRC, 'css')).filter((f) => f.endsWith('.css')).sort();
const css = cssFiles
  .map((f) => readFileSync(join(SRC, 'css', f), 'utf8'))
  .join('\n')
  .replace(/\/\*[\s\S]*?\*\//g, '') // drop comments
  .replace(/\s+/g, ' ') // collapse whitespace
  .replace(/ ?([{};,]) ?/g, '$1')
  .trim();
const jsFiles = readdirSync(join(SRC, 'js')).filter((f) => f.endsWith('.js'));
const version = createHash('sha1')
  .update(css)
  .update(jsFiles.map((f) => readFileSync(join(SRC, 'js', f), 'utf8')).join(''))
  .digest('hex')
  .slice(0, 8);

// ---------------------------------------------------------------- output
rmSync(DIST, { recursive: true, force: true });
cpSync(PUBLIC, DIST, { recursive: true });
mkdirSync(join(DIST, 'assets', 'css'), { recursive: true });
mkdirSync(join(DIST, 'assets', 'js'), { recursive: true });
writeFileSync(join(DIST, 'assets', 'css', 'site.css'), css);
for (const f of jsFiles) cpSync(join(SRC, 'js', f), join(DIST, 'assets', 'js', f));

const written = [];
const render = (template, ...args) => {
  // Each page gets a relative path back to the site root, so the site works
  // at a domain root, in a sub-folder or opened from a preview server.
  const probe = template({ root: '', site, data, imageSize, version, year: 0 }, ...args);
  const depth = probe.path.endsWith('.html') ? 0 : probe.path.split('/').filter(Boolean).length;
  // 404.html can be served from any URL depth, so it uses absolute paths.
  const root = probe.key === 'not-found' ? '/' : depth ? '../'.repeat(depth) : './';
  const ctx = { root, site, data, imageSize, version, year: new Date().getFullYear() };
  const page = template(ctx, ...args);
  const file = page.path.endsWith('.html') ? page.path : `${page.path}index.html`;
  mkdirSync(dirname(join(DIST, file)), { recursive: true });
  writeFileSync(join(DIST, file), layout(ctx, page));
  written.push(page);
};

render(home);
render(machinesIndex);
for (const machine of data.machines.machines) render(machinePage, machine);
render(partsIndex);
for (const product of data.products.products) render(productPage, product);
render(servicesPage);
render(aboutPage);
render(contactPage);
render(privacyPage);
render(notFoundPage);

writeFileSync(
  join(DIST, 'site.webmanifest'),
  JSON.stringify(
    {
      name: `${site.name} — Circular Knitting Machinery & Spare Parts`,
      short_name: site.name,
      start_url: './',
      display: 'browser',
      background_color: '#090909',
      theme_color: '#090909',
      icons: [
        { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
        { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
      ],
    },
    null,
    2
  )
);

const indexable = written.filter((p) => !p.noindex);
if (site.siteUrl) {
  const today = new Date().toISOString().slice(0, 10);
  writeFileSync(
    join(DIST, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${indexable
      .map((p) => `  <url><loc>${site.siteUrl}/${p.path}</loc><lastmod>${today}</lastmod></url>`)
      .join('\n')}\n</urlset>\n`
  );
}
writeFileSync(join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\n${site.siteUrl ? `\nSitemap: ${site.siteUrl}/sitemap.xml\n` : ''}`);

console.log(`Built ${written.length} pages into dist/ (assets v${version})`);
if (!site.siteUrl) {
  console.warn('Note: no site address set. Add "siteUrl" in src/data/site.json (or SITE_URL) to get canonical links, share images and sitemap.xml.');
}
