# Tekmora Corporate Redesign — Baseline

**Branch:** `redesign/corporate-ui`  
**Baseline commit:** `7d9511a07366737cb2bd0e1e992faa652fb2d8b0`  
**Date:** 2026-03-10  
**Stack:** React 19 + Vite 8 + react-router-dom 7 + CSS modules/global tokens + prerender SSR

## Brand (preserved)

| Token | Value |
|-------|-------|
| Accent | `#FF4D1C` |
| Accent hover | `#e03f10` |
| Dark base | `#090909` |
| Logo | `TekmoraLogo` / `TekmoraIcon` + `/brand-icon.svg` |
| Fonts | Poppins (logo/display), Plus Jakarta Sans (body), Instrument Serif (accent), JetBrains Mono |

## Route inventory (before)

### Static
`/`, `/work`, `/workflow`, `/services`, `/industries`, `/about`, `/insights`, `/contact`, `/agency-partners`, `/privacy`, `/terms`, `*` (404)

### Redirects
`/case-study` → `/work`, `/case-studies` → `/work`

### Dynamic
- Services: 26 unique slugs under `/services/:slug` (+ aliases)
- Projects: 18 under `/work/:slug`
- Insights: 14 under `/insights/:slug`
- Industries: 4 under `/industries/:slug`

**Canonical detail URLs:** 62 (+ service aliases)

## Protected systems (do not break)

- SEO: `SEOHead`, `aiSeo.ts`, `scripts/generate-sitemap.mjs`, `public/sitemap.xml`, `public/robots.txt`, `public/llms.txt`
- Contact: `POST /api/contact` (`api/contact.ts`) — SMTP + Formspree + rate limit
- Analytics: consent-gated GTM/GA (`VITE_GTM_CONTAINER_ID`, `VITE_GA_MEASUREMENT_ID`), Crisp (`VITE_CRISP_WEBSITE_ID`)
- Project imagery: preserve all existing project screenshots/posters

## Uncommitted at branch create

- `src/pages/ServicesPage/ServicesPage.tsx` / `.css` (prior interactive list WIP — superseded by corporate services redesign)

## Implementation checklist

1. [x] Audit + baseline
2. [ ] Design system tokens (corporate dual-surface)
3. [ ] Navbar + Footer
4. [ ] Homepage
5. [ ] Services overview
6. [ ] Service detail pages (shared template polish)
7. [ ] Work listing + case studies
8. [ ] About, Workflow, Agency Partners
9. [ ] Insights listing + articles
10. [ ] Contact + legal + 404
11. [ ] Marketing images + IMAGE_CREDITS.md
12. [ ] Responsive / a11y / perf / SEO regression
13. [ ] Production build + REDESIGN_REGRESSION_REPORT.md
