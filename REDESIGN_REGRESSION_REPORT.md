# Redesign Regression Report

**Branch:** `redesign/corporate-ui`  
**Baseline commit:** `7d9511a07366737cb2bd0e1e992faa652fb2d8b0`  
**Audit fix pass date:** 2026-03-10  
**Host checked:** https://www.tekmorasolution.com/ (live already serves redesign content; local fixes not yet deployed)

## Executive summary

Targeted Priority 1–3 corrections are implemented on the redesign branch. Production build + contact API tests passed locally. Full Lighthouse / all-73-URL HTTP crawl of the *new* build still needs a preview host before production deploy.

---

## Priority 1 — Technical / SEO

| Item | Status | Evidence |
|------|--------|----------|
| Homepage search vs browser discrepancy | Investigated | Live fetch of tekmorasolution.com returns the new “Complex requirements. Well-engineered software.” content. Prior search snippets likely cached/index lag, not a separate HTML tree. |
| Prerender contains current content | Verified locally | `npm run build` exit 0; `dist/index.html` includes hero copy and FAQ answers from `HOME_FAQS`. |
| Route inventory vs baseline | Verified by design | No App.tsx path renames; redirects `/case-study` and `/case-studies` retained. |
| Homepage FAQ / keyword relevance | Fixed | Visible FAQ accordion restored (`HOME_FAQS` first 8) + existing FAQ JSON-LD via `buildFaqSchema(HOME_FAQS)`. |
| Structured data / canonical / metadata | Preserved | `SEOHead` usage unchanged on pages; Google site verification tag retained in `index.html`. |
| Crisp console warning | Fixed | `LiveChat` no longer `console.warn`s in production when unset; warn → `console.info` in DEV only. Chat restores when `VITE_CRISP_WEBSITE_ID` is set on the host (documented in `.env.example`). |
| Contact `type` prefilling | Fixed | `matchContactNeed()` + `useEffect` sync from search params; aliases supported. API path still `POST /api/contact`. |
| Contact API contract | Verified | `npm run test:api` — **14/14 passed** (mock SMTP/Formspree; no live production inquiry sent). |
| Analytics / cookie consent | Preserved | Cookie accept still calls `initAnalytics()`; consent key `tekmora_cookie_consent` unchanged. Banner UI compacted only. |

**Crisp note:** The website ID is not in the repository (correct). Production must set `VITE_CRISP_WEBSITE_ID` in Hostinger/Vercel env if chat should appear. No ID was invented.

---

## Priority 2 — Homepage visuals

| Item | Status |
|------|--------|
| Oversized / 5-line hero | Fixed — `clamp(2rem, 4.2vw, 3.35rem)`, max-width ~16ch |
| “Well-engineered” break | Fixed — `.home-hero-keep { white-space: nowrap }` |
| Hero column balance / above-fold CTAs | Fixed — centered grid, constrained visual height |
| Hero photography | Updated — `team-workspace-natural-light.jpg` (Unsplash license; see IMAGE_CREDITS.md) |
| Project imagery | Preserved via `ProjectPoster` |
| Cinematic intro + preloader | Removed from `App.tsx` |
| Cookie banner | Compacted (copy + CSS); consent behaviour unchanged |
| Duplicate home + footer CTA | Removed homepage final CTA band; footer CTA retained |
| Custom illustrations | Deferred (not blocking); editorial photography + project posters used |

---

## Priority 3 — Inner pages

| Item | Status |
|------|--------|
| ALL-CAPS service/industry headlines | Display sentence-cased via `toDisplayHeadline()` |
| Industry “CORE SERVICES FOR …” | Replaced with sentence case |
| Insights “in production” join | Fixed to single H1: “Ideas built in production.” |
| Industries list CTA uppercase | Softened |
| About credibility | Existing genuine copy retained (no fabricated team) |
| Contact form API | Unchanged contract |

---

## Priority 4 — QA executed locally

| Check | Result |
|-------|--------|
| `tsc -b` | Passed |
| `npm run test:api` | Passed (14/14) |
| `npm run build` (sitemap + tsc + vite + SSR + prerender + validate) | Passed (exit 0) |
| Live production deploy | **Not performed** (per brief) |
| Lighthouse against new build | **Not run** — requires preview URL |
| Manual 73-URL HTTP matrix on new build | **Not run** — recommend after preview deploy |
| Accessibility automated audit | **Not run** |

---

## Preserved (non-negotiable)

- Brand accent `#FF4D1C`, light `#f4f4f2`, dark `#090909`
- Logo / `TekmoraLogo`
- Project screenshots and posters
- Public URLs and API endpoint `/api/contact`
- Analytics consent gating and event names used by existing CTAs
- `robots.txt`, sitemap generation, `llms.txt`, Google verification meta

---

## Remaining before production acceptance

1. Set `VITE_CRISP_WEBSITE_ID` on the host if Crisp should be live (otherwise chat stays off without console noise).
2. Deploy this branch to a **preview** environment (not production).
3. Crawl all sitemap URLs against the preview build; compare titles/H1/canonical.
4. Run Lighthouse (mobile) on Home, Services, Work, Contact.
5. Spot-check contact prefilling: `/contact?type=Not%20sure%20yet` and service CTAs.
6. Merge only after preview sign-off.

---

## Files touched in this audit-fix pass (high level)

- `src/App.tsx` — removed OpeningAnimation / Preloader
- `src/pages/HomePage/*` — hero, FAQ, CTA dedupe
- `src/components/ui/CookieBanner.*` — compact
- `src/components/layout/LiveChat.tsx` — quiet missing Crisp
- `src/pages/ContactPage/ContactPage.tsx` — type prefilling
- `src/utils/copyFormat.ts` — headline + need matching
- `src/pages/ServiceDetailPage/*`, `IndustryDetailPage.tsx`, `IndustriesPage.tsx`, `InsightsPage.tsx`
- `.env.example`, `IMAGE_CREDITS.md`, this report
