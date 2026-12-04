/**
 * Rename legacy filename tokens (no code refs) to neutral ROB RUN names.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const blogDir = path.join(root, 'public/images/blog');
const pairs = [
  ['robrun-annesburg-mine', 'robrun-urban-industrial'],
  ['robrun-annesburg-free-roam', 'robrun-urban-roam'],
];

let n = 0;
for (const [from, to] of pairs) {
  for (const file of fs.readdirSync(blogDir)) {
    if (!file.includes(from)) continue;
    const next = file.replace(from, to);
    fs.renameSync(path.join(blogDir, file), path.join(blogDir, next));
    n++;
  }
}
console.log(`Renamed ${n} blog image file(s).`);