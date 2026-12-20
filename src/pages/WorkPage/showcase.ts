/**
 * Work showcase list — edit this file only.
 *
 * Comment a URL to hide that project from the public showcase
 * (Work page, homepage selected work, search palette).
 * Uncomment a URL to show it again.
 *
 * Case study pages still open if someone visits the URL directly.
 */
export const SHOWCASE_URLS = [
  // '/work/glucotrack-cgm',
  // '/work/ems-employee-management',          // EMS
  // '/work/service-manager-system',           // Service Manager
  // '/work/warehouse-grn-automation',         // WMS
  '/work/shoestops',
  '/work/comments-fusion',
  '/work/transcend-healthcare',
  // '/work/sap-b1-production-dashboard',      // PMS
  '/work/quran-ayat-app',
  '/work/citi-books-platform',
  '/work/fitness-mobile-app',
  '/work/leoedge-dashboard',
  '/work/hyperblock-studio',
  '/work/grabzer',
  '/work/grabzer-admin',
  '/work/seven-koncepts',
  '/work/bombay-fifty',
  '/work/lb908-dashboard',
  '/work/islamabad-prime-builders'
] as const;

export const SHOWCASE_SLUGS = SHOWCASE_URLS.map(url => url.replace(/^\/work\//, ''));

export const isShownInShowcase = (slug: string) => SHOWCASE_SLUGS.includes(slug);

export const isHiddenFromShowcase = (slug: string) => !isShownInShowcase(slug);
