/**
 * Launch switches. Keep these off until the service really works.
 *
 * SUPPORT_EMAIL: set to 'support@shippingmath.com' only after email forwarding is
 * set up and a test message has arrived. While empty, no address is shown.
 *
 * CLOUDFLARE_ANALYTICS_TOKEN: paste the token from Cloudflare → Analytics & Logs →
 * Web Analytics → Add a site (JS snippet, the value of "token"). Cookieless, so no
 * consent banner is needed. While empty, no analytics script is loaded.
 */
export const SUPPORT_EMAIL = 'support@shippingmath.com';
export const CLOUDFLARE_ANALYTICS_TOKEN = '';

/**
 * Public Google AdSense publisher ID. The verification script is loaded on
 * indexable pages only; ad placements stay disabled until the account is approved.
 */
export const ADSENSE_PUBLISHER_ID = 'ca-pub-3679983774922242';

/**
 * Cloudflare Web Analytics is on through Cloudflare's automatic setup (it injects the
 * beacon itself), so no token is needed. This flag keeps the privacy pages accurate.
 */
export const CLOUDFLARE_WEB_ANALYTICS_ON = true;
export const USES_CLOUDFLARE_ANALYTICS = CLOUDFLARE_WEB_ANALYTICS_ON || Boolean(CLOUDFLARE_ANALYTICS_TOKEN);

/**
 * Who publishes the site, for structured data. Use only facts stated on /about/.
 * Don't add credentials, titles or social profiles unless they are real and public
 * (see docs/SEO_RECOVERY_BASELINE.md, decision 4).
 */
export const SITE_NAME = 'ShippingMath';
export const MAINTAINER_NAME = 'Harsh Parmar';
export const MAINTAINER_DESCRIPTION = 'Independent developer who builds and maintains ShippingMath.';

/** Schema.org nodes for the publisher and maintainer. `origin` is the site origin. */
export const organizationNode = (origin: string | URL) => ({
  '@type': 'Organization',
  '@id': new URL('/#organization', origin).toString(),
  name: SITE_NAME,
  url: new URL('/', origin).toString(),
  logo: { '@type': 'ImageObject', url: new URL('/icon-512.png', origin).toString(), width: 512, height: 512 },
});
export const maintainerNode = (origin: string | URL) => ({
  '@type': 'Person',
  '@id': new URL('/about/#maintainer', origin).toString(),
  name: MAINTAINER_NAME,
  description: MAINTAINER_DESCRIPTION,
  url: new URL('/about/', origin).toString(),
});
