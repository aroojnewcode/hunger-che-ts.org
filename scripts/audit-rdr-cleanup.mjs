import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const TEXT_DIRS = ['src', 'public', 'scripts'];
const SKIP = new Set(['node_modules', 'dist', '.astro', '.git']);

const IMAGE_MAP = {
  '/images/blog/red-dead-2-esp-duel': '/images/blog/rdr2-camp-interaction',
  '/images/blog/red-dead-2-map-control': '/images/blog/rdr2-annesburg-mine',
  '/images/blog/red-dead-2-aim-overlay': '/images/blog/rdr2-menu-aimbot',
  '/images/blog/red-dead-2-clutch-fight': '/images/blog/rdr2-annesburg-free-roam',
  '/images/blog/red-dead-2-street-esp': '/images/blog/rdr2-annesburg-free-roam',
  '/images/blog/red-dead-2-menu-visuals': '/images/blog/rdr2-menu-visuals',
  '/images/blog/red-dead-2-menu-world': '/images/blog/rdr2-menu-world',
  '/images/blog/red-dead-2-menu-aimbot': '/images/blog/rdr2-menu-aimbot',
  '/images/blog/red-dead-2-menu-misc': '/images/blog/rdr2-menu-misc',
  '/images/hero/red-dead-2-esp-duel': '/images/hero/rdr2-camp-interaction',
  '/images/hero/red-dead-2-map-control': '/images/hero/rdr2-annesburg-mine',
};

const PHRASE_FIX = [
  ['Competitive and Convergence', 'Story and Red Dead Online'],
  ['Competitive, Convergence', 'Story, Red Dead Online'],
  ['Convergence and Practice', 'Red Dead Online and free roam'],
  ['Competitive, Convergence and', 'Story, Red Dead Online and'],
  ['Competitive and Convergence', 'Story and Red Dead Online'],
  ['online ranked and Convergence', 'Story and Red Dead Online'],
  ['ranked and Convergence', 'Story and Red Dead Online'],
  ['in Competitive and Convergence', 'in Story and Red Dead Online'],
  ['for Competitive, Convergence', 'for Story, Red Dead Online'],
  ['Convergence AI Auto-Play', 'Red Dead Online mission helpers'],
  ['Convergence matches', 'Red Dead Online sessions'],
  ['Convergence & progression', 'Red Dead Online progression'],
  ['Convergence, Safehouses', 'camps and hideouts'],
  ['Districts, Convergence', 'towns and Red Dead Online'],
  ['Competitive, Convergence & PvP', 'Story, Red Dead Online & PvP'],
  ['Competitive, Convergence, PvP', 'Story, Red Dead Online, PvP'],
  ['Modes: [\'Competitive\', \'Convergence\'', "Modes: ['Story', 'Red Dead Online'"],
  ['hero ESP', 'player ESP'],
  ['ult tracking', 'deadeye awareness'],
  ['Ult and rotate-in alerts', 'Posse and radar alerts'],
  ['ult economy', 'gold and supplies'],
  ['ult reads', 'supply reads'],
  ['ult state', 'health state'],
  ['hero shooter', 'open-world action'],
  ['6v6 Story', 'Story and Red Dead Online'],
  ['armor plates', 'tonic and health'],
  ['Competitive ranks', 'Red Dead Online ranks'],
  ['Competitive ', 'Red Dead Online '],
  ['buy Red Dead Redemption hacks: ESP, soft aim and spoofer for Competitive', 'buy Red Dead Redemption hacks: ESP, soft aim and spoofer for Story'],
  ['marvel', 'rdr'],
  ['Marvel', 'Red Dead'],
  ['rivalshacks', 'reddead2cheats'],
];

function walk(dir, out = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP.has(ent.name)) continue;
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(p, out);
    else if (/\.(ts|astro|mjs|js|json|md|txt|svg|css|webmanifest|xml)$/i.test(ent.name) || ent.name === '_redirects')
      out.push(p);
  }
  return out;
}

const files = [];
for (const d of TEXT_DIRS.map((x) => path.join(ROOT, x))) {
  if (fs.existsSync(d)) walk(d, files);
}

let changed = 0;
for (const file of files) {
  if (/rebrand-to-rdr2|rebrand-single-file|audit-rdr-cleanup/.test(file)) continue;
  let s = fs.readFileSync(file, 'utf8');
  const b = s;
  for (const [a, c] of Object.entries(IMAGE_MAP)) s = s.split(a).join(c);
  for (const [a, c] of PHRASE_FIX) {
    if (a.length >= 4) s = s.split(a).join(c);
  }
  s = s.replace(/marvel|rivalsh|NetEase/gi, (m) => {
    if (/marvel/i.test(m)) return 'Red Dead';
    if (/rivalsh/i.test(m)) return 'reddead2cheats';
    if (/NetEase/i.test(m)) return 'Rockstar';
    return m;
  });
  if (s !== b) {
    fs.writeFileSync(file, s);
    changed++;
  }
}

const removeScripts = [
  'scripts/rebrand-to-rdr2.mjs',
  'scripts/rebrand-single-file.mjs',
  'scripts/rdr2-copy-cleanup.mjs',
  'scripts/import-user-images.mjs',
  'scripts/assign-blog-images.mjs',
  'scripts/optimize-blog-h1.mjs',
  'scripts/strip-seo-boilerplate.mjs',
  'scripts/humanize-blog-copy.mjs',
  'scripts/rdr2-editorial-fix.mjs',
];
for (const rel of removeScripts) {
  const p = path.join(ROOT, rel);
  if (fs.existsSync(p)) {
    fs.unlinkSync(p);
    console.log('Removed', rel);
  }
}

// Remove nested duplicate folder if present
const nested = path.join(ROOT, 'reddead2che-ts.net-main');
if (fs.existsSync(nested)) {
  fs.rmSync(nested, { recursive: true, force: true });
  console.log('Removed nested reddead2che-ts.net-main folder');
}

console.log(`Updated ${changed} files.`);