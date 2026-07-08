# Cloudflare Pages Deployment Guide

## One-Time Project Setup

1. Push this repository to GitHub (or fork it there).
2. Log in to [Cloudflare Pages](https://pages.cloudflare.com/) → **Create a project** → **Connect to Git**.
3. Select the repository and set:
   - **Framework preset:** None (custom)
   - **Root directory:** `shadcn-ui`
   - **Build command:**
     ```
     npx playwright install --with-deps chromium && npm install && npm run build:seo
     ```
   - **Build output directory:** `dist`
4. Click **Save and Deploy**.

## Environment Variables

Set the following in **Settings → Environment Variables**.  
⚠️ Add each variable for **both Production and Preview** environments.

| Variable | Where to get it |
|---|---|
| `ANTHROPIC_API_KEY` | [console.anthropic.com](https://console.anthropic.com/) → API Keys |
| `RESEND_API_KEY` | [resend.com](https://resend.com/) → API Keys |

> **Note:** Variables set for Production are not automatically available for Preview deployments (and vice versa). You must add them explicitly to both environments in the Cloudflare dashboard.

## How It Works

| Layer | Detail |
|---|---|
| **SPA routing** | `public/_redirects` → `/* /index.html 200` catches all client-side routes |
| **API functions** | `functions/api/*.ts` are deployed as [Cloudflare Pages Functions](https://developers.cloudflare.com/pages/functions/). They serve at `/api/*` automatically — no extra config required. |
| **Prerendering** | `npm run build:seo` runs Playwright to prerender all 31 routes into `dist/`. Cloudflare serves the static HTML directly; the SPA hydrates in the browser. |

## Custom Domain

1. In Cloudflare Pages → your project → **Custom domains** → **Set up a custom domain**.
2. Enter `usdvisionai.com` (add `www` separately if needed).
3. Cloudflare will provision an SSL certificate automatically.
4. After domain verification, update `RESEND_API_KEY`'s from-address in `functions/api/contact.ts`:
   - Change `onboarding@resend.dev` → `noreply@usdvisionai.com`
   - Verify the domain in Resend first: [Resend Domains](https://resend.com/domains)

## Local Development

```bash
# Install Wrangler (Cloudflare's CLI)
npm install -g wrangler

# Serve functions + frontend locally
npx wrangler pages dev dist --compatibility-date=2024-01-01

# Or for hot-reload frontend dev (functions won't run):
npm run dev
```

## Redeployment

Every push to the connected GitHub branch triggers a new build automatically. Manual redeploy: Cloudflare Pages dashboard → **Deployments** → **Retry deployment**.
