import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const covers = [
  '/images/blog/robrun-cheats-showcase.webp',
  '/images/blog/robrun-police-garage.webp',
  '/images/blog/robrun-gameplay-hook.webp',
  '/images/blog/robrun-gameplay-heist.webp',
  '/images/blog/robrun-gameplay-pvp.webp',
  '/images/blog/robrun-gameplay-rob2.webp',
  '/images/blog/robrun-skin-changer.webp',
];
const files = [
  'src/i18n/en.ts',
  'src/data/blog/posts.ts',
  'src/data/blog/keyword-posts.ts',
  'src/data/blog/feature-guide-posts.ts',
];

let n = 0;
for (const rel of files) {
  const file = path.join(root, rel);
  let text = fs.readFileSync(file, 'utf8');
  const before = text;
  text = text.replace(/\/images\/blog\/robrun-[a-z0-9-]+\.webp/g, () => {
    const pick = covers[n % covers.length];
    n++;
    return pick;
  });
  if (text !== before) fs.writeFileSync(file, text);
}
console.log(`Assigned ${n} blog cover references.`);