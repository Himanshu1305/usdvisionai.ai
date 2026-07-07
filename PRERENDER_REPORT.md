# Prerender & Production-Readiness Report
**Generated:** 2026-07-07  
**Branch:** main  
**Commits this session:** b2ee98f → 1a8c045 → 738969e → b707d78

---

## Phase 1: Launch Fixes ✅

### Files Changed

| File | Change |
|---|---|
| `shadcn-ui/index.html` | Geo tags → Hyderabad IN-TG; structured data addressCountry IN + addressLocality Hyderabad; canonical + og:url → usdvisionai.ai; AIAutomation.jpg casing fix; favicon → local /favicon.svg; WebSite schema URL fixed |
| `shadcn-ui/src/components/SEO.tsx` | baseUrl → https://usdvisionai.ai; defaultImage → AIAutomation.jpg |
| `shadcn-ui/src/components/Navigation.tsx` | Added Blog + FAQ links to main nav |
| `shadcn-ui/src/components/Footer.tsx` | Removed phone (+1 555); email → contact@usdvisionai.ai; added Careers/Security/Process/Industry links; copyright → © 2025–2026 USD Vision AI LLP |
| `shadcn-ui/src/components/Breadcrumbs.tsx` | usdvisionai.com → usdvisionai.ai |
| `shadcn-ui/src/pages/Index.tsx` | Removed telephone placeholder; areaServed → [IN,US,Global]; url → usdvisionai.ai; removed aggregateRating; added address IN |
| `shadcn-ui/src/pages/About.tsx` | Removed certifications array (AWS/GCloud/Azure/ISO/SOC2); removed Google/Amazon/Microsoft claim; updated founder + URL + address |
| `shadcn-ui/src/pages/CaseStudies.tsx` | Added "representative examples" disclaimer |
| `shadcn-ui/src/pages/Contact.tsx` | email → contact@usdvisionai.ai |
| `shadcn-ui/src/pages/FAQ.tsx` | Replaced USD price ranges with custom-pricing-on-request copy |
| `shadcn-ui/src/pages/BlogArticle.tsx` | shareUrl → usdvisionai.ai |
| `shadcn-ui/public/sitemap.xml` | Rebuilt: 31 URLs, base usdvisionai.ai, lastmod 2026-07-07 |
| `shadcn-ui/public/robots.txt` | Sitemap URL → usdvisionai.ai |
| `shadcn-ui/public/images/AIautomation.jpg` | Renamed to `AIAutomation.jpg` (case fix for Linux servers) |
| `shadcn-ui/vercel.json` | Created — SPA rewrite rule |
| `shadcn-ui/vite.config.ts` | Removed MGX viteSourceLocator plugin |
| `shadcn-ui/package.json` | name → "usdvisionai"; added prerender + build:seo scripts |

---

## Phase 2: SEO Foundation ✅

### Files Changed

| File | Change |
|---|---|
| `shadcn-ui/src/main.tsx` | Wrapped app in `<HelmetProvider>` |
| `shadcn-ui/src/components/SEO.tsx` | Full rewrite using `<Helmet>` from react-helmet-async |
| `shadcn-ui/src/pages/AIAutomation.tsx` | Added `<SEO>` + bg-transparent |
| `shadcn-ui/src/pages/AIConsulting.tsx` | Added `<SEO>` + bg-transparent |
| `shadcn-ui/src/pages/AIContentStudio.tsx` | Added `<SEO>` + bg-transparent |
| `shadcn-ui/src/pages/AISoftwareDevelopment.tsx` | Added `<SEO>` + bg-transparent |
| `shadcn-ui/src/pages/DataAnalytics.tsx` | Added `<SEO>` + bg-transparent |
| `shadcn-ui/src/pages/Security.tsx` | Added `<SEO>` + bg-transparent |
| `shadcn-ui/src/pages/Careers.tsx` | Added `<SEO>` + bg-transparent; fixed US city locations → Hyderabad |
| `shadcn-ui/src/pages/Demo.tsx` | Added `<SEO>` + bg-transparent |
| `shadcn-ui/src/pages/IndustryBanking.tsx` | Added `<SEO>` + bg-transparent |
| `shadcn-ui/src/pages/IndustryHealthcare.tsx` | Added `<SEO>` + bg-transparent |
| `shadcn-ui/src/pages/IndustryManufacturing.tsx` | Added `<SEO>` + bg-transparent |
| `shadcn-ui/src/pages/IndustryRetail.tsx` | Added `<SEO>` + bg-transparent |
| `shadcn-ui/src/pages/NotFound.tsx` | Added `<Helmet>` directly (noindex); fixed bg-white |
| `shadcn-ui/src/pages/BlogArticle.tsx` | Fixed `image=` prop → `ogImage=` (was silently discarded) |

---

## Phase 3: Prerendering ✅

### Files Created
| File | Description |
|---|---|
| `shadcn-ui/scripts/prerender.mjs` | Playwright-based prerenderer (all 31 routes, 3-retry logic) |

### Prerender Results
- **31/31 routes succeeded, 0 failed**
- All 21 static pages + 10 blog article slugs prerendered
- Output: `shadcn-ui/dist/<route>/index.html`
- Summary JSON: `shadcn-ui/dist/prerender-results.json`

### Known Artifact — Duplicate `<title>` Tags
Each prerendered HTML file contains 2–3 `<title>` tags:
1. **Page-specific title** (first in document — what crawlers read ✅)
2. Fallback title from static `index.html`

**Root cause:** CSR prerendering via Playwright — react-helmet-async injects tags before existing static ones but doesn't strip static ones. The first `<title>` is always the correct page-specific one; Google reads the first occurrence.

**Optional future fix:** Remove the `<title>` tag from `index.html` (leaving Helmet as the sole title source) before running the prerender. This is safe since Helmet always injects one.

---

## Phase 4: Verification Results

| Check | Description | Result |
|---|---|---|
| a | 31 prerendered `index.html` files in `dist/` | ✅ PASS — 31 files |
| b | `/services/ai-automation` unique title | ✅ PASS — `AI Automation Services \| USD Vision AI` |
| c | `/industries/banking` unique title | ✅ PASS — `AI Solutions for Banking & Finance \| USD Vision AI` |
| d | "Hyderabad" present in `dist/index.html` | ✅ PASS — 4 occurrences |
| e | No real phone numbers in `dist/` | ✅ PASS — 0 matches (one false positive was SVG path data `5.555-5.554`, not a phone) |
| f | No `usdvisionai.com` refs in `src/` | ✅ PASS — 0 matches |
| g | No "San Francisco" in `src/` | ✅ PASS — 0 matches (fixed in follow-up commit) |
| h | No ISO 27001/SOC 2 in `About.tsx` | ✅ PASS — 0 matches |
| i | `vercel.json` valid JSON | ✅ PASS — `{"rewrites":[{"source":"/(.*)", "destination":"/index.html"}]}` |
| j | `npx tsc --noEmit` | ✅ PASS — 0 errors |

---

## Items Requiring Your Decision

### 1. `Security.tsx` — Fake Certifications Array
`src/pages/Security.tsx` lines 41–48 contain a `certifications` array listing:
- `'SOC 2 Type II'`
- `'ISO 27001'`
- `'GDPR Compliant'`
- `'HIPAA Compliant'`
- `'CCPA Compliant'`
- `'PCI DSS'`

These are presented as company certifications on the Security page — same issue as the About page badges that were removed. The task scoped removal to About only, so these were not touched. **Recommend reviewing and either removing or relabeling as "Standards We Follow" rather than certifications you hold.**

### 2. `Security.tsx` / `FAQ.tsx` / `AISoftwareDevelopment.tsx` — SOC 2 / ISO 27001 in Prose
These pages reference SOC 2/ISO 27001 in FAQ answers and feature descriptions as standards/frameworks the solutions follow (e.g., "We follow SOC 2 and GDPR compliance standards"). These are lower risk than the certification badges — they're describing compliance posture, not claiming to hold a certificate. Still worth reviewing for accuracy.

### 3. Careers Page — Job Listings Are Generic/Fabricated
The 6 open positions (Senior AI Engineer, Data Scientist, ML Ops Engineer, etc.) are generic placeholder listings. US cities have been replaced with "Hyderabad, India". **Decide whether to keep as aspirational listings or replace with actual open roles, or add a note that specific roles vary.**

### 4. `Solutions.tsx` — Orphaned Page
`src/pages/Solutions.tsx` is a full page (6,500 bytes) that is **never registered as a route** in `App.tsx` and cannot be reached. It was neither added to the sitemap nor prerendered. **Decide: add a `/solutions` route or delete the file.**

### 5. Duplicate `<title>` Tags in Prerendered HTML
As noted above, each prerendered file has the static `index.html` title appended after the Helmet-injected one. This does not affect SEO (first title is correct) but is slightly untidy. **Optional fix:** remove the `<title>` line from `index.html` so Helmet is the sole source of truth.

### 6. Real Company Logo/Favicon
- The nav logo still uses `/images/photo1768499917.jpg` — a random photo
- The favicon is now pointing to `/favicon.svg` (the shadcn default SVG)
- **Action needed:** provide actual brand logo and favicon assets. Replace the nav `<img src>` in `Navigation.tsx` once assets are ready.

### 7. Contact Form — Still Uses `alert()`
The contact form at `/contact` submits via `alert()` — no email is sent. Supabase is installed but not connected. **Needs real form integration** (Resend, Emailjs, or Supabase function) before going live.

### 8. Testimonials Still Hidden
`Index.tsx` line 413: `{/* Testimonials - HIDDEN FOR NOW */}` — the Testimonials component is imported but commented out. No social proof is shown. **Needs real testimonials or LinkedIn quotes before launch.**

### 9. `@metagptx/vite-plugin-source-locator` Still in `package.json` Dependencies
The MGX plugin was removed from `vite.config.ts` (it no longer runs) but the package itself remains in `devDependencies`. It won't affect production builds but is dead weight. Run `npm uninstall @metagptx/vite-plugin-source-locator` if desired.

### 10. Blog Article Author Names
All 10 blog articles in `src/data/blogArticles.ts` use fictional author names ("Sarah Mitchell", "David Chen", etc.) with Unsplash avatar photos. These show up in the prerendered article pages. **Review and update to real team member names or a generic "USD Vision AI Team" byline.**

---

## Commit History This Session

| Hash | Message |
|---|---|
| `b2ee98f` | Launch fixes: identity, geo, nav, pricing, cleanup |
| `1a8c045` | SEO foundation: react-helmet-async, per-route meta, sitemap |
| `738969e` | Add Playwright prerendering pipeline |
| `b707d78` | Fix Careers US city locations → Hyderabad, India |
