/**
 * Finds duplicate titles/descriptions and cannibalization risks after build.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const failures = [];

function walkHtml(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) walkHtml(full, out);
    else if (e.name.endsWith('.html')) out.push(full);
  }
  return out;
}

function bucket(map, key, val) {
  if (!key) return;
  const k = key.trim().toLowerCase();
  if (!map.has(k)) map.set(k, []);
  map.get(k).push(val);
}

if (!fs.existsSync(dist)) {
  console.error('FAIL  dist missing');
  process.exit(1);
}

const titles = new Map();
const descs = new Map();
const htmlFiles = walkHtml(dist).filter((f) => !f.includes('404'));

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  if (html.length < 800 && /refresh/i.test(html)) continue;
  const rel = path.relative(dist, file).replace(/\\/g, '/');
  const title = (html.match(/<title[^>]*>([^<]*)<\/title>/i) || [, ''])[1];
  const desc = (html.match(/name=["']description["'][^>]+content=["']([^"']*)["']/i) ||
    html.match(/content=["']([^"']*)["'][^>]+name=["']description["']/i) || [, ''])[1];
  bucket(titles, title, rel);
  bucket(descs, desc, rel);
}

for (const [title, paths] of titles) {
  if (paths.length > 1) failures.push(`Duplicate <title> (${paths.length}): "${title.slice(0, 70)}" → ${paths.join(', ')}`);
}

for (const [desc, paths] of descs) {
  if (paths.length > 1 && desc.length > 30) {
    failures.push(`Duplicate meta description (${paths.length}) → ${paths.slice(0, 4).join(', ')}${paths.length > 4 ? '…' : ''}`);
  }
}

import { BLOG_SUPPORT_OF } from './seo-support-config.mjs';

const ORIGIN = 'https://getrobruncheats.net';

for (const { slug, canonical } of BLOG_SUPPORT_OF) {
  const htmlPath = path.join(dist, 'blog', slug, 'index.html');
  if (!fs.existsSync(htmlPath)) {
    failures.push(`supportOf page missing from build: ${slug}`);
    continue;
  }
  const html = fs.readFileSync(htmlPath, 'utf8');
  if (!/name=["']robots["'][^>]+noindex/i.test(html) && !/content=["'][^"']*noindex/i.test(html)) {
    failures.push(`supportOf missing noindex: /blog/${slug}/`);
  }
  const canonUrl = `${ORIGIN}${canonical.startsWith('/') ? canonical : `/${canonical}`}`;
  if (!html.includes(`href="${canonUrl}"`)) {
    failures.push(`supportOf canonical ≠ ${canonical}: /blog/${slug}/`);
  }
  const sm = fs.existsSync(path.join(dist, 'sitemap-0.xml'))
    ? fs.readFileSync(path.join(dist, 'sitemap-0.xml'), 'utf8')
    : '';
  const url = `${ORIGIN}/blog/${slug}/`;
  if (sm.includes(url)) failures.push(`supportOf post in sitemap: ${slug}`);
}

const forumSrc = fs.readFileSync(path.join(root, 'src/data/forum.ts'), 'utf8');
const forumSection = forumSrc.split('export const forumPosts')[1] ?? '';
for (const m of forumSection.matchAll(/slug:\s*"([^"]+)"[\s\S]*?sourcePath:\s*"([^"]+)"/g)) {
  const slug = m[1];
  const canonical = m[2];
  const htmlPath = path.join(dist, 'forum', slug, 'index.html');
  if (!fs.existsSync(htmlPath)) continue;
  const html = fs.readFileSync(htmlPath, 'utf8');
  if (!/noindex/i.test(html)) failures.push(`forum mirror missing noindex: /forum/${slug}/`);
  const canonUrl = `${ORIGIN}${canonical}`;
  if (!html.includes(`href="${canonUrl}"`)) {
    failures.push(`forum canonical ≠ ${canonical}: /forum/${slug}/`);
  }
}

const eliteInSitemap = /rob-run-cheats\/elite/.test(
  fs.existsSync(path.join(dist, 'sitemap-0.xml'))
    ? fs.readFileSync(path.join(dist, 'sitemap-0.xml'), 'utf8')
    : '',
);
if (eliteInSitemap) failures.push('Elite product URL in sitemap');

if (failures.length) {
  console.error('SEO duplicate / cannibalization issues:\n');
  for (const f of failures.slice(0, 25)) console.error(` - ${f}`);
  if (failures.length > 25) console.error(` … and ${failures.length - 25} more`);
  process.exit(1);
}

console.log(`PASS  No duplicate titles/descriptions among ${htmlFiles.length} HTML files`);
console.log(`PASS  supportOf + forum mirrors: noindex, canonical, sitemap (${BLOG_SUPPORT_OF.length} blog companions)`);