/**
 * Download the approved Red Dead Redemption screenshot set, wipe old hero/blog gameplay
 * assets, write clean WebP masters, then optimize width variants.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const heroDir = path.join(root, 'public', 'images', 'hero');
const blogDir = path.join(root, 'public', 'images', 'blog');
const widths = [320, 400, 512, 640, 960];

const BASE =
  'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/red-dead-2/f2609d45-0e57-4a51-9200-e519edcad54a';

/** Approved public media — short local basenames + SEO alt text. */
const MEDIA = [
  {
    id: 'red-dead-2-esp-duel',
    url: `${BASE}/1795387355118-zsv2tv-screenshot-2026-11-23-031556.webp`,
    alt: 'Red Dead Redemption shootout with player ESP boxes and outlaw name tags',
    caption: 'Team fight ESP',
    captionDesc: 'Boxes and tags in a live skirmish',
  },
  {
    id: 'red-dead-2-aim-overlay',
    url: `${BASE}/1795387338829-i2jkzm-screenshot-2026-11-23-031639.webp`,
    alt: 'Red Dead Redemption soft aim circle and ESP skeleton on a mid-range target',
    caption: 'Soft aim live',
    captionDesc: 'FOV ring with skeleton ESP',
  },
  {
    id: 'red-dead-2-menu-visuals',
    url: `${BASE}/1795387049115-h4bhpo-screenshot-2026-11-23-031821.webp`,
    alt: 'Red Dead Redemption cheat menu Visuals tab with player ESP and skeleton toggles',
    caption: 'Visuals menu',
    captionDesc: 'Player ESP and bone overlays',
  },
  {
    id: 'red-dead-2-menu-world',
    url: `${BASE}/1795387042722-tz30v0-screenshot-2026-11-23-031858.webp`,
    alt: 'Red Dead Redemption cheat World tab showing hero logic and cooldown ESP options',
    caption: 'World ESP',
    captionDesc: 'Abilities, mines, and map objects',
  },
  {
    id: 'red-dead-2-menu-aimbot',
    url: `${BASE}/1795387033028-kpx1mv-screenshot-2026-11-23-031926.webp`,
    alt: 'Red Dead Redemption aimbot settings menu with smoothing and target presets',
    caption: 'Aimbot menu',
    captionDesc: 'Smoothing, FOV, and key binds',
  },
  {
    id: 'red-dead-2-menu-misc',
    url: `${BASE}/1795386981496-ejtdui-screenshot-2026-11-23-032033.webp`,
    alt: 'Red Dead Redemption cheat Misc tab with skin changer and utility modules',
    caption: 'Misc & skins',
    captionDesc: 'Skin changer and extras',
  },
  {
    id: 'red-dead-2-map-control',
    url: `${BASE}/1795386882037-7mxuyq-screenshot-2026-11-23-032159.webp`,
    alt: 'Red Dead Redemption Red Dead Online map with ESP markers on objectives and players',
    caption: 'Objective ESP',
    captionDesc: 'Control point awareness overlay',
  },
  {
    id: 'red-dead-2-street-esp',
    url: `${BASE}/1795386849550-jmrfd8-screenshot-2026-11-23-032325.webp`,
    alt: 'Red Dead Redemption urban lane with distance ESP readouts on multiple heroes',
    caption: 'Street awareness',
    captionDesc: 'Distance tags on a city lane',
  },
  {
    id: 'red-dead-2-clutch-fight',
    url: `${BASE}/1795386797756-23z56w-screenshot-2026-11-23-032550.webp`,
    alt: 'Red Dead Redemption close-quarters fight with ESP health bars and aim assist',
    caption: 'Clutch range',
    captionDesc: 'Health ESP in a tight duel',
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

wipeGameplayDir(heroDir);
wipeGameplayDir(blogDir);

const catalog = [];
for (const item of MEDIA) {
  process.stdout.write(`Fetching ${item.id}… `);
  const buf = await download(item.url);
  await writeMasterAndVariants(heroDir, item.id, buf);
  await writeMasterAndVariants(blogDir, item.id, buf);
  catalog.push({
    id: item.id,
    src: `/images/hero/${item.id}.webp`,
    blogSrc: `/images/blog/${item.id}.webp`,
    alt: item.alt,
    caption: item.caption,
    captionDesc: item.captionDesc,
  });
  console.log('ok');
}

const catalogPath = path.join(root, 'src', 'data', 'mediaLibrary.ts');
const catalogTs = `/** Approved Red Dead Redemption gameplay screenshots (Supabase import). */
export const mediaLibrary = ${JSON.stringify(catalog, null, 2)} as const;

export type MediaAsset = (typeof mediaLibrary)[number];

export function mediaById(id: string): MediaAsset {
  const hit = mediaLibrary.find((m) => m.id === id);
  if (!hit) throw new Error(\`Unknown media id: \${id}\`);
  return hit;
}

/** Rotate blog/product cover images across the approved set. */
export function mediaForIndex(index: number): MediaAsset {
  return mediaLibrary[Math.abs(index) % mediaLibrary.length];
}
`;
fs.writeFileSync(catalogPath, catalogTs, 'utf8');

const heroTs = `import { mediaLibrary } from './mediaLibrary';

/** Homepage hero gameplay slides — approved screenshots only. */
export const heroGameplayImages = mediaLibrary.map((img) => ({
  src: img.src,
  alt: img.alt,
  caption: img.caption,
  captionDesc: img.captionDesc,
}));
`;
fs.writeFileSync(path.join(root, 'src', 'data', 'heroGameplayImages.ts'), heroTs, 'utf8');

console.log(`Imported ${catalog.length} images into hero/ + blog/ and wrote mediaLibrary.ts`);