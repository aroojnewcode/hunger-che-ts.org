import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const assets = [
  {
    url: 'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/rob-run/17b9a1bf-b085-4c30-aa99-c77f87181cc5/1795527672837-k93gfq-hunger-skin-changer-interface.webp',
    base: 'hunger-skin-changer',
  },
  {
    url: 'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/rob-run/0e8cac87-34a2-43c4-86a8-b81d9b69148b/1795516772083-zyg5rc-i-showcased-the-best-hunger-cheats-in-2026-2-12-screenshot.webp',
    base: 'hunger-cheats-showcase',
  },
  {
    url: 'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/rob-run/17b9a1bf-b085-4c30-aa99-c77f87181cc5/1795459007982-2q6yzr-underground-police-garage-showdown.webp',
    base: 'hunger-police-garage',
  },
  {
    url: 'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/rob-run/f8fb1df6-697d-4d9b-b239-91326d061bf8/1794936116400-77la9m-v-ri-kurunczi-niki-these-hunger-cheats-are-insane-wc2co9dwgeu-1058x595-0m27s.webp',
    base: 'hunger-gameplay-hook',
  },
  {
    url: 'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/rob-run/f8fb1df6-697d-4d9b-b239-91326d061bf8/1794936068169-qf90mx-v-ri-kurunczi-niki-these-hunger-cheats-are-insane-wc2co9dwgeu-1058x595-1m06s.webp',
    base: 'hunger-gameplay-extraction',
  },
  {
    url: 'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/rob-run/225f6a30-6122-4c29-9cf0-e9e2b7459c9b/1794652122504-5i19bm-hunger-img3.webp',
    base: 'hunger-gameplay-pvp',
  },
  {
    url: 'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/rob-run/ad4c79ec-795c-4c4f-b7f2-4126c15eb0d4/1794586145548-9ks9ea-rob2.webp',
    base: 'hunger-gameplay-rob2',
  },
];

const blogDir = path.join(root, 'public/images/blog');
fs.mkdirSync(blogDir, { recursive: true });

for (const { url, base } of assets) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed ${url}: ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  const filename = `${base}.webp`;
  fs.writeFileSync(path.join(blogDir, filename), buf);
  console.log('Saved', filename);
}