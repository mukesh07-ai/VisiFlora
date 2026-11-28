# VisiFlora™ — Bing & Microsoft Copilot #1 Ranking Execution Guide

This document explains all **Bing-specific technical SEO** features already built into this codebase and the exact **post-deployment steps** needed to maximize your ranking on **Bing Search**, **Bing Image Search**, and **Microsoft Copilot**.

---

## 1. What Is Already Implemented in the Codebase

1. **IndexNow Instant Indexing Support**:
   - Hosted IndexNow verification key file at `/b7e4a9c2d1f04e83a6c5b2d9e1f4082a.txt`.
   - Ready-to-run instant submission script: `./scripts/submit-indexnow.sh https://your-live-domain.com` (pings `https://api.indexnow.org/indexnow` so Bing indexes new/updated pages within minutes instead of days).
2. **Bing Crawler & Preview Directives (`robots.txt` & `<meta name="bingbot">`)**:
   - Explicitly permits `Bingbot`, `BingPreview`, `msnbot`, `msnbot-media`, and `AdIdxBot`.
   - Sets `max-snippet:-1, max-image-preview:large, max-video-preview:-1` on all pages.
3. **Bing SERP Favicons & Web App Manifest**:
   - Linked `favicon.svg`, `favicon-32x32.png`, `apple-touch-icon.png`, and `site.webmanifest` so Bing displays your brand eye-iris icon directly beside search results (improving CTR).
4. **Bing-Weighted Metadata & Freshness Signals**:
   - Exact-match primary keyword alignment across `<title>`, `<h1>`, `<h2>`, `<meta name="keywords">`, `og:locale="en_US"`, `hreflang="en-us"`, `<meta name="author">`, and `datePublished` / `dateModified`.
5. **Rich Schema.org JSON-LD Graph for Bing & Copilot**:
   - `Organization`, `WebSite`, `WebPage` (with `speakable` selectors & `dateModified`), `BreadcrumbList`, `Product` (with `Offer` details including `priceValidUntil`, `itemCondition`, `hasMerchantReturnPolicy`, `AggregateRating`, `Review`), `HowTo` (usage steps), and `FAQPage`.
6. **Bing Table Extraction & Rich Image Sitemap**:
   - Semantic package comparison `<table>` with `<caption>`, `<thead>`, and `<th scope="col">` for Bing featured comparison snippets.
   - `sitemap.xml` includes `<lastmod>` and `<image:title>` + `<image:caption>` tags for Bing Image Search.

---

## 2. Mandatory Post-Deployment Steps (To Rank #1 on Bing)

> *Code alone makes your site technically eligible for #1; Bing's ranking algorithm also requires live verification, IndexNow pings, engagement metrics, and domain authority.*

### Step A — Verify in Bing Webmaster Tools
1. Deploy the site to your live HTTPS domain (e.g., `https://eng-visi-flora.com/` or your custom domain).
2. Sign in to **Bing Webmaster Tools**: `https://www.bing.com/webmasters`
3. Add your site (or import directly from Google Search Console) and verify ownership:
   - Copy the `<meta name="msvalidate.01" content="...">` value from Bing Webmaster Tools and uncomment/paste it in the `<head>` of `index.html`, `terms-and-conditions.html`, `privacy-policy.html`, and `disclaimer.html`.
4. Submit your sitemap URL: `https://your-domain.com/sitemap.xml`.

### Step B — Trigger IndexNow Immediately After Every Update
Run from your terminal (from the repo root) after deploying changes:
```bash
chmod +x scripts/submit-indexnow.sh
./scripts/submit-indexnow.sh https://your-domain.com
```
*(HTTP `200` or `202` confirms Bing & IndexNow accepted the URLs.)*

### Step C — Enable Microsoft Clarity (Dwell Time & Engagement Signals)
Bing incorporates user engagement metrics (click-through rate, time on page, low pogo-sticking).
1. Create a free project at `https://clarity.microsoft.com/` and link it to your Bing Webmaster Tools account.
2. Add your Clarity tracking script inside `index.html` (with `defer` / `async` near `</body>` so it never blocks LCP).

### Step D — Bing-Specific Off-Page Ranking Boosters
Unlike Google, Bing places noticeably higher weight on:
- **Exact-Match Anchor Text & Relevant Backlinks**: Acquire editorial mentions and contextual links from eye-health, nutrition, and wellness publications using clean brand + topic anchors (e.g., *VisiFlora eye wellness supplement*, *gut-eye connection formula*).
- **Social Signals**: Bing explicitly factors public social engagement (Facebook, X/Twitter, LinkedIn, Pinterest shares) into ranking and freshness. Share your canonical URL with Open Graph previews enabled.
- **Bing URL Inspection & SEO Analyzer**: Inside Bing Webmaster Tools, run **URL Inspection** on `/` and fix any live crawl or redirect warnings immediately.
- **YMYL Medical Trust Signals**: Because eye supplements are a health topic, add an editorial review byline and link to primary clinical references (the NIH/NEI AREDS2 reference is already linked) to strengthen credibility in Bing and Copilot answers.
