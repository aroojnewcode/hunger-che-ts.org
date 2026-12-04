import sharp from 'sharp';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { copyFileSync, existsSync } from 'node:fs';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const userStill = path.join(
  process.env.USERPROFILE ?? '',
  '.cursor/projects/c-Users-DELL-7280-Downloads-getrobrunche-ts-net-main/assets/image-b37c6f9e-f84c-4aed-a4d8-71f7dd805c59.png',
);
const full = path.join(root, 'assets/favicon-heist-full.png');
const out = path.join(root, 'assets/brand-logo.png');

if (existsSync(userStill)) {
  copyFileSync(userStill, full);
}

const src = existsSync(full) ? full : out;
const meta = await sharp(src).metadata();
const w = meta.width ?? 1024;
const h = meta.height ?? 1024;
/** Center square: robber, bag, and clown mask fill the tab icon. */
/** Tighter square so the mask fills browser tabs at 16–32px. */
const size = Math.round(Math.min(w, h) * 0.78);
const left = Math.round((w - size) / 2);
const top = Math.round((h - size) / 2 - h * 0.04);

await sharp(src)
  .extract({
    left: Math.max(0, Math.min(left, w - size)),
    top: Math.max(0, Math.min(top, h - size)),
    width: Math.min(size, w),
    height: Math.min(size, h),
  })
  .png()
  .toFile(out);

console.log('Cropped favicon source (center)', { w, h, left, top, size });