/** Approved RDR screenshots — hero carousel uses purple mod-menu captures only. */
export const mediaLibrary = [
  {
    id: 'rdr2-menu-visuals',
    hero: true,
    src: '/images/hero/rdr2-menu-visuals.webp',
    blogSrc: '/images/blog/rdr2-menu-visuals.webp',
    alt: 'Red Dead Redemption mod menu Visuals tab with player ESP, skeleton and outlaw ESP toggles',
    caption: 'Visuals ESP',
    captionDesc: 'Player ESP, lawmen and horse markers',
  },
  {
    id: 'rdr2-menu-world',
    hero: true,
    src: '/images/hero/rdr2-menu-world.webp',
    blogSrc: '/images/blog/rdr2-menu-world.webp',
    alt: 'Red Dead Redemption cheat menu World tab with animal ESP, loot markers and teleport',
    caption: 'World radar',
    captionDesc: 'Loot, animals and map objects',
  },
  {
    id: 'rdr2-menu-aimbot',
    hero: true,
    src: '/images/hero/rdr2-menu-aimbot.webp',
    blogSrc: '/images/blog/rdr2-menu-aimbot.webp',
    alt: 'Red Dead Redemption aimbot mod menu with smoothing, FOV and recoil control',
    caption: 'Aimbot menu',
    captionDesc: 'Soft aim, bone select and ADS',
  },
  {
    id: 'rdr2-menu-misc',
    hero: true,
    src: '/images/hero/rdr2-menu-misc.webp',
    blogSrc: '/images/blog/rdr2-menu-misc.webp',
    alt: 'Red Dead Redemption mod menu Misc tab with stream-proof, cloud config and panic keys',
    caption: 'Misc & stream-proof',
    captionDesc: 'Cloud DMA, hotkeys and presets',
  },
  {
    id: 'rdr2-camp-interaction',
    hero: false,
    src: '/images/hero/rdr2-camp-interaction.webp',
    blogSrc: '/images/blog/rdr2-camp-interaction.webp',
    alt: 'Red Dead Redemption Story camp gameplay at Horseshoe Overlook with Arthur Morgan',
    caption: 'Story camp',
    captionDesc: 'Single-player free roam setup',
  },
  {
    id: 'rdr2-annesburg-mine',
    hero: false,
    src: '/images/hero/rdr2-annesburg-mine.webp',
    blogSrc: '/images/blog/rdr2-annesburg-mine.webp',
    alt: 'Red Dead Redemption Annesburg Jameson coal mine town gameplay on PC',
    caption: 'Annesburg mine',
    captionDesc: 'Roanoke Ridge industrial town',
  },
  {
    id: 'rdr2-annesburg-free-roam',
    hero: false,
    src: '/images/hero/rdr2-annesburg-free-roam.webp',
    blogSrc: '/images/blog/rdr2-annesburg-free-roam.webp',
    alt: 'Red Dead Redemption free roam on horseback in Annesburg with location HUD',
    caption: 'Free roam ride',
    captionDesc: 'Open-world travel and minimap',
  },
] as const;

export type MediaAsset = (typeof mediaLibrary)[number];

export function mediaById(id: string): MediaAsset {
  const hit = mediaLibrary.find((m) => m.id === id);
  if (!hit) {
    throw new Error(`Unknown media id: ${id}`);
  }
  return hit;
}

export const heroMediaLibrary = mediaLibrary.filter((m) => m.hero);
export const blogMediaLibrary = mediaLibrary;