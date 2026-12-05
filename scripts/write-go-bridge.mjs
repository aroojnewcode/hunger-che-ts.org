/**
 * Write dist/go/<slug>/index.html checkout bridges after astro build.
 * Worker, _redirects, and serve.mjs prefer 302; plain static hosts need these files.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CHECKOUT_PATH_REDIRECTS } from '../src/config/checkout-redirects.mjs';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const distGo = path.join(root, 'dist', 'go');

/** Unique /go/<slug>/ → affiliate URL (slash form only). */
function checkoutBridges() {
  const entries = new Map();
  for (const [from, dest] of CHECKOUT_PATH_REDIRECTS) {
    if (!from.startsWith('/go/') || !from.endsWith('/')) continue;
    const slug = from.slice('/go/'.length, -1);
    if (!slug || slug.includes('/')) continue;
    if (!entries.has(slug)) entries.set(slug, dest);
  }
  return entries;
}

function escapeHtml(s) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function bridgeHtml(target) {
  const safe = escapeHtml(target);
  const js = JSON.stringify(target);
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8"/>
<meta name="robots" content="noindex,nofollow"/>
<meta http-equiv="refresh" content="0;url=${safe}"/>
<link rel="canonical" href="${safe}"/>
<title>Redirecting to checkout</title>
<script>location.replace(${js});</script>
</head>
<body>
<p>Redirecting to secure checkout… <a href="${safe}" rel="noopener noreferrer sponsored">Continue</a></p>
</body>
</html>
`;
}

const bridges = checkoutBridges();
if (!fs.existsSync(path.join(root, 'dist'))) {
  console.error('write-go-bridge: dist/ missing — run astro build first.');
  process.exit(1);
}

fs.rmSync(distGo, { recursive: true, force: true });

for (const [slug, target] of bridges) {
  if (target.includes('PLACEHOLDER')) {
    console.error(`write-go-bridge: refuse to write bridge for ${slug} (placeholder checkout URL).`);
    process.exit(1);
  }
  const dir = path.join(distGo, slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), bridgeHtml(target), 'utf8');
}

console.log(`Wrote ${bridges.size} checkout bridge(s) under dist/go/.`);