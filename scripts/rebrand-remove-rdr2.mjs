/**
 * Replace "Red Dead Redemption" branding with "Red Dead Redemption" in site copy.
 * Preserves: reddead2cheats.net, rdr2-* asset filenames, redDead2 checkout keys, URL path slugs.
 */
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const SKIP_DIRS = new Set(['node_modules', 'dist', '.git', '.astro']);
const EXT = new Set(['.ts', '.tsx', '.astro', '.mjs', '.js', '.css', '.md', '.txt', '.json', '.svg']);

function walk(dir, out = []) {
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) {
      if (SKIP_DIRS.has(name)) continue;
      walk(full, out);
    } else if (EXT.has(path.extname(name).toLowerCase())) {
      out.push(full);
    }
  }
  return out;
}

const protectors = [
  /reddead2cheats\.net/gi,
  /rdr2-[a-z0-9-]+/gi,
  /\bredDead2\b/g,
  /\/go\/red-dead-2\//g,
  /red-dead-2-[a-z0-9-]+/g,
  /\/products\/red-dead-2-cheats/g,
];

function protect(text) {
  const tokens = [];
  let out = text;
  for (const re of protectors) {
    out = out.replace(re, (match) => {
      const token = `\x00PROTECT${tokens.length}\x00`;
      tokens.push(match);
      return token;
    });
  }
  return { out, tokens };
}

function unprotect(text, tokens) {
  return text.replace(/\x00PROTECT(\d+)\x00/g, (_, i) => tokens[Number(i)] ?? _);
}

function transform(text) {
  const { out: protectedText, tokens } = protect(text);
  let s = protectedText;

  s = s.replace(/Red Dead Redemption/g, 'Red Dead Redemption');
  s = s.replace(/red dead redemption/g, 'red dead redemption');
  s = s.replace(/RED DEAD REDEMPTION/g, 'RED DEAD REDEMPTION');
  s = s.replace(/Red Dead/g, 'Red Dead');
  s = s.replace(/red dead/g, 'red dead');
  s = s.replace(/\bRDR2\b/g, 'RDR');
  s = s.replace(/Rdr/g, 'Rdr');
  // SEO keyword strings like 'red dead redemption cheats' already handled above.

  return unprotect(s, tokens);
}

const files = [
  ...walk(path.join(root, 'src')),
  ...walk(path.join(root, 'public')),
  ...walk(path.join(root, 'docs')),
  ...walk(path.join(root, 'scripts')),
  path.join(root, 'README.md'),
  path.join(root, 'package.json'),
].filter((f) => fs.existsSync(f));

let changed = 0;
for (const file of files) {
  const raw = fs.readFileSync(file, 'utf8');
  if (!raw.includes('Redemption 2') && !raw.includes('redemption 2') && !raw.includes('Red Dead') && !raw.includes('RDR')) {
    continue;
  }
  const next = transform(raw);
  if (next !== raw) {
    fs.writeFileSync(file, next, 'utf8');
    changed++;
    console.log('updated', path.relative(root, file));
  }
}

console.log(`Done. ${changed} files updated.`);