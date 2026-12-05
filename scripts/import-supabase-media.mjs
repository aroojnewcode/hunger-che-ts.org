/**
 * Download the approved HUNGER screenshot set, wipe old hero/blog gameplay
 * assets, write clean WebP masters, then optimize width variants.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const blogDir = path.join(root, 'public', 'images', 'blog');
const widths = [320, 400, 512, 640, 960];

const SUPABASE =
  'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/hunger';

/** Approved public media — local basenames match existing site paths. */
const MEDIA = [
  {
    id: 'hunger-cheats-showcase',
    url: `${SUPABASE}/cca2201a-cc10-4e8d-8111-5846274d9396/1796195033975-x3hde0-hunger-dma-cheat-full-showcase-esp-insta-search-aimbot-zorvex-1-12-screenshot.webp`,
    alt: 'Hunger Cheats full menu — ESP, loot search, and aimbot settings on HUNGER Steam PC',
    caption: 'Full toolkit',
    captionDesc: 'ESP, aimbot and search in one menu',
  },
  {
    id: 'hunger-police-garage',
    url: `${SUPABASE}/225f6a30-6122-4c29-9cf0-e9e2b7459c9b/1796293235591-6z8ygn-h1.webp`,
    alt: 'HUNGER gameplay with player ESP overlays during an indoor encounter',
    caption: 'Indoor PvP',
    captionDesc: 'Player ESP in a close fight',
  },
  {
    id: 'hunger-gameplay-hook',
    url: `${SUPABASE}/f2609d45-0e57-4a51-9200-e519edcad54a/1796389686736-bsyw1l-hunger-7.webp`,
    alt: 'Hunger Cheats in match — ESP and gameplay modifiers active',
    caption: 'Live match',
    captionDesc: 'Overlay during extraction gameplay',
  },
  {
    id: 'hunger-gameplay-extraction',
    url: `${SUPABASE}/cca2201a-cc10-4e8d-8111-5846274d9396/1796194972245-kb897a-hunger-dma-cheat-full-showcase-esp-insta-search-aimbot-zorvex-1-20-screenshot.webp`,
    alt: 'HUNGER cheat interface showing ESP tabs and aimbot configuration',
    caption: 'Menu overview',
    captionDesc: 'ESP categories and combat settings',
  },
  {
    id: 'hunger-gameplay-pvp',
    url: `${SUPABASE}/cca2201a-cc10-4e8d-8111-5846274d9396/1796194950321-2f6nij-hunger-dma-cheat-full-showcase-esp-insta-search-aimbot-zorvex-1-34-screenshot.webp`,
    alt: 'Hunger Cheats aimbot and ESP options for HUNGER on Windows',
    caption: 'Aimbot setup',
    captionDesc: 'Targeting, FOV and smoothing controls',
  },
  {
    id: 'hunger-gameplay-rob2',
    url: `${SUPABASE}/225f6a30-6122-4c29-9cf0-e9e2b7459c9b/1796293105264-6cw0f9-hunger-img-1.webp`,
    alt: 'HUNGER world view with Hunger Cheats visual ESP enabled',
    caption: 'World ESP',
    captionDesc: 'Environmental and player awareness',
  },
  {
    id: 'hunger-skin-changer',
    url: `${SUPABASE}/225f6a30-6122-4c29-9cf0-e9e2b7459c9b/1796293116018-zavkqj-hungerimg2.webp`,
    alt: 'Hunger Cheats software interface — themes, scaling and profile settings',
    caption: 'Interface',
    captionDesc: 'Menu customization and configs',
  },
];

function wipeGameplayDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    if (fs.statSync(full).isDirectory()) continue;
    if (/\.(png|jpe?g|webp)$/i.test(name)) {
      fs.unlinkSync(full);
    }
  }
}

async function download(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Download failed ${res.status}: ${url}`);
  return Buffer.from(await res.arrayBuffer());
}

async function writeMasterAndVariants(dir, id, buffer) {
  const master = path.join(dir, `${id}.webp`);
  await sharp(buffer).webp({ quality: 82, effort: 6 }).toFile(master);

  const og = path.join(dir, `${id}-og.webp`);
  await sharp(buffer)
    .resize({ width: 1200, height: 630, fit: 'cover', position: 'centre' })
    .webp({ quality: 78, effort: 6 })
    .toFile(og);

  for (const width of widths) {
    const out = path.join(dir, `${id}-${width}.webp`);
    await sharp(buffer)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 68, effort: 6, smartSubsample: true })
      .toFile(out);
  }
}

wipeGameplayDir(blogDir);

const catalog = [];
for (const item of MEDIA) {
  process.stdout.write(`Fetching ${item.id}… `);
  const buf = await download(item.url);
  await writeMasterAndVariants(blogDir, item.id, buf);
  catalog.push({
    id: item.id,
    hero: true,
    src: `/images/blog/${item.id}.webp`,
    alt: item.alt,
    caption: item.caption,
    captionDesc: item.captionDesc,
  });
  console.log('ok');
}

const catalogPath = path.join(root, 'src', 'data', 'mediaLibrary.ts');
const catalogTs = `/** Approved HUNGER screenshots — Supabase import (hunger media library). */
export const mediaLibrary = ${JSON.stringify(catalog, null, 2)} as const;

export type MediaAsset = (typeof mediaLibrary)[number];

export function mediaById(id: string): MediaAsset {
  const hit = mediaLibrary.find((m) => m.id === id);
  if (!hit) {
    throw new Error(\`Unknown media id: \${id}\`);
  }
  return hit;
}

/** Hero carousel — skip marketing showcase still; first gameplay frame leads. */
export const heroMediaLibrary = mediaLibrary.filter((m) => m.hero).slice(1);
export const blogMediaLibrary = mediaLibrary;

/** Rotate blog/product cover images across the approved set. */
export function mediaForIndex(index: number): MediaAsset {
  return mediaLibrary[Math.abs(index) % mediaLibrary.length];
}
`;
fs.writeFileSync(catalogPath, catalogTs, 'utf8');

const heroTs = `import { heroMediaLibrary } from './mediaLibrary';

/** Homepage hero — Supabase HUNGER gameplay captures. */
export const heroGameplayImages = heroMediaLibrary.map((img) => ({
  src: img.src,
  alt: img.alt,
  caption: img.caption,
  captionDesc: img.captionDesc,
}));
`;
fs.writeFileSync(path.join(root, 'src', 'data', 'heroGameplayImages.ts'), heroTs, 'utf8');

console.log(`Imported ${catalog.length} images into public/images/blog and updated mediaLibrary.ts`);