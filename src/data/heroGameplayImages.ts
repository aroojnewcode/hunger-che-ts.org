import { heroMediaLibrary } from './mediaLibrary';

/** Homepage hero — Supabase HUNGER gameplay captures. */
export const heroGameplayImages = heroMediaLibrary.map((img) => ({
  src: img.src,
  alt: img.alt,
  caption: img.caption,
  captionDesc: img.captionDesc,
}));
