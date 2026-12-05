import { CHECKOUT_URLS } from './checkout-redirects.mjs';

/** Affiliate checkout destinations (Zadeyo UROOJ). */
export const CHECKOUT = CHECKOUT_URLS;

export type CheckoutProduct = keyof typeof CHECKOUT;

/** URL slug for /go/[slug]/ legacy redirect pages. */
export const CHECKOUT_SLUGS: Record<CheckoutProduct, string> = {
  hungerCheats: 'hunger-cheats',
  hwidSpoofer: 'hwid-spoofer',
  skinChanger: 'skin-changer',
  ugc: 'ugc',
  cloudDma: 'cloud-dma',
};

export const CHECKOUT_SLUG_TO_PRODUCT = Object.fromEntries(
  Object.entries(CHECKOUT_SLUGS).map(([product, slug]) => [slug, product as CheckoutProduct]),
) as Record<string, CheckoutProduct>;

function resolveProductKey(product: CheckoutProduct | string): CheckoutProduct {
  if (product in CHECKOUT_SLUGS) return product as CheckoutProduct;
  if (Object.prototype.hasOwnProperty.call(CHECKOUT_SLUG_TO_PRODUCT, product)) {
    return CHECKOUT_SLUG_TO_PRODUCT[product];
  }
  return 'hungerCheats';
}

/** Direct Zadeyo affiliate URL for visible “Get access” / buy CTAs. */
export function checkoutPath(product: CheckoutProduct | string = 'hungerCheats'): string {
  return CHECKOUT[resolveProductKey(product)];
}

/** On-site /go/* hop (middleware, _redirects, bookmarks). */
export function checkoutGoPath(product: CheckoutProduct | string = 'hungerCheats'): string {
  const slug = CHECKOUT_SLUGS[resolveProductKey(product)];
  return `/go/${slug}/`;
}

export function checkoutRedirectPath(product: CheckoutProduct = 'hungerCheats'): string {
  return checkoutGoPath(product);
}

export function checkoutExternalUrl(product: CheckoutProduct = 'hungerCheats'): string {
  return CHECKOUT[product];
}

export const PRIMARY_CHECKOUT_PATH = checkoutPath('hungerCheats');

export function checkoutForSlug(slug: string): string {
  switch (slug) {
    case 'unlock-all':
      return checkoutPath('skinChanger');
    case 'hwid-spoofer':
      return checkoutPath('hwidSpoofer');
    case 'ugc':
    case 'account-recovery':
      return checkoutPath('ugc');
    case 'cloud-dma':
      return checkoutPath('cloudDma');
    case 'lite':
    case 'pro':
    case 'elite':
    default:
      return checkoutPath('hungerCheats');
  }
}

export function resolveCheckoutHref(href: string): string {
  const normalized = href.startsWith('/') ? href : `/${href}`;
  const goMatch = normalized.match(/^\/go\/([^/]+)\/?$/);
  if (goMatch) {
    const slug = goMatch[1];
    const product = CHECKOUT_SLUG_TO_PRODUCT[slug];
    if (product) return checkoutPath(product);
    if (slug === 'hunger-cheats' || slug === 'rob-run') return checkoutPath('hungerCheats');
  }

  if (!href.startsWith('http')) {
    return normalized;
  }

  for (const [product, url] of Object.entries(CHECKOUT) as [CheckoutProduct, string][]) {
    if (href === url || href.startsWith(`${url}&`) || href.startsWith(`${url}?`)) {
      return checkoutPath(product);
    }
  }

  if (href.includes('%2Fproducts%2Fhwid-spoofer') || href.includes('/products/hwid-spoofer')) {
    return checkoutPath('hwidSpoofer');
  }
  if (href.includes('%2Fproducts%2Fskin-changer') || href.includes('/products/skin-changer')) {
    return checkoutPath('skinChanger');
  }
  if (href.includes('%2Fproducts%2Fugc') || href.includes('/products/ugc')) {
    return checkoutPath('ugc');
  }
  if (href.includes('%2Fproducts%2Fcloud-dma') || href.includes('/products/cloud-dma')) {
    return checkoutPath('cloudDma');
  }
  if (
    href.includes('%2Fproducts%2Fhunger') ||
    href.includes('/products/hunger') ||
    href.includes('PLACEHOLDER-HUNGER') ||
    href.includes('%2Fproducts%2Frobrun') ||
    href.includes('/products/robrun') ||
    href.includes('%2Fproducts%2Frob-run')
  ) {
    return checkoutPath('hungerCheats');
  }

  return href;
}