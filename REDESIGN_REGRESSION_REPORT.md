# Redesign Regression Report

**Branch:** `redesign/corporate-ui`  
**Commit pushed:** `e961467`  
**Baseline commit:** `7d9511a07366737cb2bd0e1e992faa652fb2d8b0`  
**Report updated:** 2026-03-10  
**Production untouched:** yes (no merge to `main`, no Hostinger/production deploy)

## Preview access

| Channel | URL | Notes |
|---------|-----|-------|
| **Public tunnel (recommended for review)** | https://honest-brooms-stop.loca.lt | Proxies local production build (`serve dist` on `:4173`). Tunnel adds `x-robots-tag: noindex`. May show a one-time localtunnel interstitial. |
| Local production build | http://127.0.0.1:4173 | Same build used for automated checks |
| Vercel preview | https://techmora-7otfgpct1-faizanhassan47s-projects.vercel.app | Deployed as `preview` target; **Vercel Authentication** (SSO) required — not publicly crawlable |
| GitHub branch | `origin/redesign/corporate-ui` | https://github.com/Faizanhassan47/Company-/tree/redesign/corporate-ui |

**Not deployed to production.** Production remains https://www.tekmorasolution.com/

---

## Automated route verification (73 sitemap URLs)

**Command:** `node scripts/verify-preview.mjs http://127.0.0.1:4173`  
**Result:** **73 / 73 OK** (HTTP 200, title present, `main` present)

Sample home:
- Status `200`
- Title: `Tekmora Solutions | Custom Software & App Development`
- H1: `Complex requirements. Well-engineered software.`
- Canonical: `https://www.tekmorasolution.com/` (production canonical retained — correct for preview)
- Robots meta: `index, follow, max-image-preview:large`
- JSON-LD: present

Full machine output: `tmp-preview-verify.json` (local artifact; not required in git).

---

## SEO / indexability checks

| Check | Result |
|-------|--------|
| Canonicals on preview HTML | Point to `https://www.tekmorasolution.com/...` (no alternate indexable host) |
| Production `robots.txt` | Unchanged vs preview build copy; still allows `/`, disallows `/api/` `/admin/`, lists production sitemap |
| Preview tunnel robots | `x-robots-tag: noindex, nofollow, …` on tunnel responses |
| Vercel preview | Deployment Protection + not promoted to production |
| Duplicate indexable pages introduced | **No** — preview is either noindex (tunnel) or auth-gated (Vercel); canonicals stay on production |
| Google site verification meta | Still present in `index.html` |

---

## Lighthouse (homepage)

Tool: Lighthouse 13.8.0, Chrome headless.

| Environment | Form factor | Performance | Accessibility | Best practices | SEO |
|-------------|-------------|-------------|---------------|----------------|-----|
| Preview (`127.0.0.1:4173`) | Desktop | **97** | **96** | **100** | **100** |
| Preview (`127.0.0.1:4173`) | Mobile | **72** | **96** | **100** | **100** |
| Production (`tekmorasolution.com`) | Desktop | 92 | 96 | 100 | 100 |
| Production (`tekmorasolution.com`) | Mobile | 77 | 96 | 100 | 100 |

Interpretation:
- Desktop performance improved vs current production (97 vs 92).
- Mobile performance slightly lower than current production (72 vs 77) — monitor after Hostinger CDN/caching; not a SEO/a11y regression.
- Accessibility / best-practices / SEO scores match production at 96 / 100 / 100.

Artifacts: `tmp-lh-preview-desktop.json`, `tmp-lh-preview-mobile.json`, `tmp-lh-prod-desktop.json`, `tmp-lh-prod-mobile.json`.

---

## Functional checks (preview build)

| Check | Result |
|-------|--------|
| Contact `?type=Not%20sure%20yet` prefills need | **Pass** (combobox value `Not sure yet`) |
| Nav structure Services / Work / Company / Insights / Contact | Present |
| Opening animation / preloader | Removed |
| Homepage FAQ section | Present (visible + JSON-LD) |
| Cookie consent keys / analytics gate | Unchanged (`tekmora_cookie_consent` → `initAnalytics`) |
| Crisp missing-ID console.warn in production | Removed (DEV info only) |
| Contact API unit tests | **14/14 pass** (`npm run test:api`) — no live production inquiry |
| TypeScript build | Pass (`npm run build` earlier this session) |
| Brand accent / logo / project posters | Preserved |

---

## Production protection confirmation

- No push to `main`
- No `vercel deploy --prod`
- No Hostinger production deploy (MCP auth unavailable; not attempted)
- Production robots/sitemap/canonical targets unchanged in source

---

## Remaining reviewer notes

1. Prefer the **localtunnel** URL for independent browser review; if the tunnel expires, re-run `npx serve dist -l 4173` + `npx localtunnel --port 4173`, or open http://127.0.0.1:4173 locally.
2. To use the Vercel URL without SSO, disable Deployment Protection for the `techmora` project previews in the Vercel dashboard (optional).
3. Mobile Lighthouse performance is the only soft flag vs production; investigate image weight / hero asset after merge decision if needed.
4. Set `VITE_CRISP_WEBSITE_ID` on the host when chat should be enabled.

---

## Approval gate

Ready for independent preview review. **Do not merge to `main` or deploy production until the reviewer signs off.**
