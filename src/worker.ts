/**
 * Cloudflare Worker: 301 www/http (+ alternate hosts) → https://hunger-cheats.org,
 * 302 /go/* checkout hops, then static assets.
 * Requires assets.run_worker_first = true so this runs before index.html is served.
 */
import { resolveCheckoutPathRedirect } from './config/checkout-redirects.mjs';

export interface Env {
  ASSETS: Fetcher;
}

const CANONICAL_HOST = 'hunger-cheats.org';
const LEGACY_HOSTS = new Set([
  'getrobruncheats.net',
  'www.getrobruncheats.net',
  'reddead2cheats.net',
  'www.reddead2cheats.net',
  'robrun-cheats.com',
  'www.robrun-cheats.com',
  'robrun-hacks.net',
  'www.robrun-hacks.net',
  'buyrobruncheats.org',
  'www.buyrobruncheats.org',
]);

function needsHostRedirect(request: Request, url: URL): boolean {
  const host = url.hostname.toLowerCase();
  if (LEGACY_HOSTS.has(host)) return true;
  if (host !== CANONICAL_HOST && host !== `www.${CANONICAL_HOST}`) return false;

  const forwarded = (request.headers.get('x-forwarded-proto') ?? '')
    .split(',')[0]
    .trim()
    .toLowerCase();
  const proto = forwarded || url.protocol.replace(':', '');
  return host.startsWith('www.') || proto === 'http';
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (needsHostRedirect(request, url)) {
      url.protocol = 'https:';
      url.hostname = CANONICAL_HOST;
      return Response.redirect(url.toString(), 301);
    }

    let pathname = url.pathname;
    if (pathname !== '/' && !pathname.endsWith('/')) {
      const withSlash = `${pathname}/`;
      if (resolveCheckoutPathRedirect(withSlash)) {
        url.pathname = withSlash;
        pathname = withSlash;
      }
    }

    const checkoutTarget = resolveCheckoutPathRedirect(pathname);
    if (checkoutTarget) {
      return Response.redirect(checkoutTarget, 302);
    }

    return env.ASSETS.fetch(request);
  },
};