import { mediaLibrary, mediaById, type MediaAsset } from './mediaLibrary';

export interface GameplayImage {
  id: string;
  src: string;
  blogSrc: string;
  alt: string;
  caption: string;
  captionDesc: string;
}

function fromMedia(asset: MediaAsset): GameplayImage {
  return {
    id: asset.id,
    src: asset.blogSrc,
    blogSrc: asset.blogSrc,
    alt: asset.alt,
    caption: asset.caption,
    captionDesc: asset.captionDesc,
  };
}

export const gameplayImages = {
  espMapOverlay: fromMedia(mediaById('rdr2-camp-interaction')),
  vehicleEsp: fromMedia(mediaById('rdr2-annesburg-free-roam')),
  combatOverlay: fromMedia(mediaById('rdr2-annesburg-mine')),
  aimbotFov: fromMedia(mediaById('rdr2-menu-aimbot')),
  airEsp: fromMedia(mediaById('rdr2-menu-world')),
  groundEsp: fromMedia(mediaById('rdr2-annesburg-mine')),
  mapOverlayIcon: fromMedia(mediaById('rdr2-menu-world')),
  hackResults: fromMedia(mediaById('rdr2-camp-interaction')),
  menuVisuals: fromMedia(mediaById('rdr2-menu-visuals')),
  menuWorld: fromMedia(mediaById('rdr2-menu-world')),
  menuAimbot: fromMedia(mediaById('rdr2-menu-aimbot')),
  menuMisc: fromMedia(mediaById('rdr2-menu-misc')),
} as const satisfies Record<string, GameplayImage>;

export type GameplayImageId = keyof typeof gameplayImages;

export function getGameplayImage(id: GameplayImageId): GameplayImage {
  return gameplayImages[id];
}

export const gameplayImageList = Object.values(gameplayImages);

export const NEW_BLOG_COVERS = mediaLibrary.map((m) => m.blogSrc);

export const NEW_BLOG_ALTS: Record<string, string> = Object.fromEntries(
  mediaLibrary.map((m) => [m.blogSrc, m.alt]),
);