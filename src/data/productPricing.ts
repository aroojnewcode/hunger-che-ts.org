export type ProductPlanId = 'access';

export interface ProductPlan {
  id: ProductPlanId;
  label: string;
  priceUsd?: number;
  priceNote: string;
}

/** Single checkout CTA — durations live on the checkout partner. */
const accessPlan: ProductPlan = {
  id: 'access',
  label: 'Get access',
  priceNote: 'Monthly or lifetime keys on partner checkout',
};

/**
 * Optional starting USD prices for Product JSON-LD Offers.
 * Must match Zadeyo HUNGER listing (30-day key); omit when unknown.
 */
const fromPriceUsdBySlug: Record<string, number | undefined> = {
  lite: 35,
  pro: 35,
  'unlock-all': undefined,
  'hwid-spoofer': 35,
  ugc: 50,
};

export function getProductPlans(_productSlug: string): ProductPlan[] {
  return [accessPlan];
}

export function getProductFromPriceUsd(productSlug: string): number | undefined {
  return fromPriceUsdBySlug[productSlug];
}

export function formatPlanPrice(usd: number): string {
  return `$${usd}`;
}

export function checkoutUrlWithPlan(baseUrl: string, _planId?: ProductPlanId): string {
  return baseUrl;
}