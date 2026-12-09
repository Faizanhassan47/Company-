# Redesign Regression Report

**Branch:** `redesign/corporate-ui`  
**Baseline commit:** `7d9511a07366737cb2bd0e1e992faa652fb2d8b0`  
**Report date:** 2026-03-10

## Status summary

Corporate dual-surface redesign is in progress on a dedicated branch. Shared chrome, homepage, services overview, and sitewide light CSS restyle for major pages are implemented. Full route-by-route visual QA, Lighthouse runs, and production prerender validation remain incomplete.

| Check | Result | Notes |
|-------|--------|-------|
| Dedicated redesign branch | Verified | `redesign/corporate-ui` |
| Baseline commit recorded | Verified | See `REDESIGN_BASELINE.md` |
| TypeScript `tsc -b` | Passed | After Home/Services/Nav rewrite |
| Production build | Passed (agent) | Composer agent reported `npm run build` success after page CSS restyle; re-verify before merge |
| Route inventory unchanged | Verified by design | No App.tsx route path renames; Insights added to primary nav only |
| API `/api/contact` | Not modified | Contract preserved |
| SEOHead / sitemap / robots / llms.txt | Not intentionally changed | Sitemap still generated from `publicRoutes.json` + data slugs |
| Analytics / Crisp / cookie consent | Not modified | |
| Project imagery | Preserved | Marketing stock added under `public/images/marketing/` only |
| Lighthouse / perf baseline | Not run | Pending |
| Full responsive matrix | Not run | Pending |
| WCAG audit | Not run | Pending |
| Contact form live submit test | Not run | Avoid production inquiries per brief |

## Original vs final routes

Static and dynamic URL sets are unchanged from `REDESIGN_BASELINE.md` (14 static incl. 404, 2 redirects, 62 canonical detail URLs + service aliases).

Nav presentation change only: primary items are Services, Work, Company (dropdown), Insights, Contact. Paths for About, Workflow, Agency Partners, Industries remain identical.

## Preserved technical components

- `api/contact.ts`
- `src/utils/analytics.ts` + CookieBanner
- `src/components/seo/SEOHead.tsx`, `src/data/aiSeo.ts`
- `scripts/generate-sitemap.mjs`, `public/robots.txt`, `public/llms.txt`
- `ProjectPoster` / existing project assets
- Brand accent `#FF4D1C` and `TekmoraLogo`

## Major files changed (implementation so far)

- `src/styles/variables.css` — light corporate tokens + on-dark pairs
- `src/styles/redesign.css` — button/utility light adaptations
- `src/App.tsx` — removed decorative `MovingField`
- `index.html` — theme-color to light surface
- `src/config/publicRoutes.json` — Insights `nav: true`
- `src/components/layout/Navbar.tsx` + `.css`
- `src/components/layout/Footer.tsx` + `.css`
- `src/pages/HomePage/*`
- `src/pages/ServicesPage/*`
- Page CSS restyles: Work, CaseStudy, About, Workflow, AgencyPartners, Insights, InsightDetail, Contact, Legal shared, NotFound, Industries, IndustryDetail, ServiceDetail
- `IMAGE_CREDITS.md`, `REDESIGN_BASELINE.md`

## Newly sourced marketing images

See `IMAGE_CREDITS.md` (3 Unsplash photos under `public/images/marketing/`).

## Detected / remaining issues

1. Deeper editorial TSX rebuilds for About/Workflow/Agency/Work/Contact content layouts are CSS-forward; some pages may still carry older section structures or marketing tone.
2. OpeningAnimation / Preloader still cinematic — consider simplifying for corporate tone.
3. CookieBanner and LiveChat not visually re-audited on light theme.
4. Full responsive breakpoints (320–1920), accessibility, and performance comparisons not yet executed.
5. Insights “field notes” visual language still editorial-heavy; fabricated “100%” stat removed.

## Do not mark complete until

- [ ] Local visual pass on every public route
- [ ] Contact form dry-run against non-production or mocked endpoint
- [ ] Sitemap generation + prerender validate
- [ ] Lighthouse mobile sample on Home, Services, Work, Contact
- [ ] Explicit SEO metadata spot-check vs baseline inventory
