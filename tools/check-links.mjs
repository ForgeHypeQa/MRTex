#!/usr/bin/env node
// Checks every internal link, image and script in dist/ points at a file that exists,
// and that each page has one <h1>, a title and a description.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const DIST = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const pages = [];
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path);
    else if (name.endsWith('.html')) pages.push(path);
  }
};
walk(DIST);

const problems = [];
let links = 0;
for (const page of pages) {
  const html = readFileSync(page, 'utf8');
  const label = page.slice(DIST.length + 1);
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));

  if ((html.match(/<h1[\s>]/g) || []).length !== 1) problems.push(`${label}: expected exactly one <h1>`);
  if (!/<title>[^<]{10,}<\/title>/.test(html)) problems.push(`${label}: missing or short <title>`);
  if (!/<meta name="description" content="[^"]{20,}"/.test(html)) problems.push(`${label}: missing or short description`);
  for (const m of html.matchAll(/<img\b[^>]*>/g)) {
    if (!/\salt="/.test(m[0])) problems.push(`${label}: image without alt`);
    if (!/\swidth="\d+"/.test(m[0])) problems.push(`${label}: image without width/height`);
  }

  const refs = [
    ...[...html.matchAll(/\s(?:href|src)="([^"]+)"/g)].map((m) => m[1]),
    ...[...html.matchAll(/\ssrcset="([^"]+)"/g)].flatMap((m) => m[1].split(',').map((part) => part.trim().split(/\s+/)[0])),
  ];
  for (const ref of refs) {
    if (/^(https?:|mailto:|tel:|data:)/.test(ref)) continue;
    links += 1;
    const [pathAndQuery, hash] = ref.replace(/&amp;/g, '&').split('#');
    const path = pathAndQuery.split('?')[0];
    if (!path) {
      if (hash && !ids.has(hash)) problems.push(`${label}: no element with id "${hash}"`);
      continue;
    }
    let target = path.startsWith('/') ? join(DIST, path) : join(dirname(page), path);
    if (existsSync(target) && statSync(target).isDirectory()) target = join(target, 'index.html');
    if (!existsSync(target)) {
      problems.push(`${label}: broken link ${ref}`);
    } else if (hash && target.endsWith('.html') && !new RegExp(`\\sid="${hash}"`).test(readFileSync(target, 'utf8'))) {
      problems.push(`${label}: ${ref} has no element with id "${hash}"`);
    }
  }
}

console.log(`${pages.length} pages, ${links} internal references checked.`);
if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log('No problems found.');
