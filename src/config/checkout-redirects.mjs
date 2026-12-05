/**
 * Zadeyo affiliate checkout (UROOJ).
 * hunger → Lite, Pro, hero, header, and all main “Get access” CTAs.
 * ugc / cloudDma / hwidSpoofer / skinChanger → matching product pages only.
 */
export const CHECKOUT_URLS = {
  hungerCheats:
    'https://zadeyo.com/go/UROOJ?to=%2Fproducts%2Fhunger&sf=zadeyo',
  hwidSpoofer: 'https://zadeyo.com/go/UROOJ?to=%2Fproducts%2Fhwid-spoofer&sf=zadeyo',
  skinChanger: 'https://zadeyo.com/go/UROOJ?to=%2Fproducts%2Fskin-changer&sf=zadeyo',
  ugc: 'https://zadeyo.com/go/UROOJ?to=%2Fproducts%2Fugc&sf=zadeyo',
  cloudDma: 'https://zadeyo.com/go/UROOJ?to=%2Fproducts%2Fcloud-dma&sf=zadeyo',
};

/** Checkout paths → external product URLs (Node serve, CF _redirects, Astro middleware). */
export const CHECKOUT_PATH_REDIRECTS = new Map([
  ['/go/hunger-cheats', CHECKOUT_URLS.hungerCheats],
  ['/go/hunger-cheats/', CHECKOUT_URLS.hungerCheats],
  ['/go/hwid-spoofer', CHECKOUT_URLS.hwidSpoofer],
  ['/go/hwid-spoofer/', CHECKOUT_URLS.hwidSpoofer],
  ['/go/skin-changer', CHECKOUT_URLS.skinChanger],
  ['/go/skin-changer/', CHECKOUT_URLS.skinChanger],
  ['/go/ugc', CHECKOUT_URLS.ugc],
  ['/go/ugc/', CHECKOUT_URLS.ugc],
  ['/go/cloud-dma', CHECKOUT_URLS.cloudDma],
  ['/go/cloud-dma/', CHECKOUT_URLS.cloudDma],
  // /go/rob-run/ → /go/hunger-cheats/ via PATH_REDIRECTS only (avoids duplicate CF _redirects).
]);

export function resolveCheckoutPathRedirect(pathname) {
  const direct = CHECKOUT_PATH_REDIRECTS.get(pathname);
  if (direct) return direct;

  if (pathname !== '/' && !pathname.endsWith('/')) {
    return CHECKOUT_PATH_REDIRECTS.get(`${pathname}/`) ?? null;
  }

  return null;
}