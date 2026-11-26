# SEO

This document covers the keyword strategy, everything implemented in the code, and the off-site work that decides rankings after launch.

> Rankings for competitive terms like "website design in Dubai" depend on on-site quality **and** off-site authority (Google Business Profile, reviews, backlinks, time). The code below gives the site the strongest possible foundation; the [post-launch checklist](#post-launch-checklist) is what moves it up the results.

## Keyword map

One primary keyword cluster per URL, so pages never compete with each other.

| URL                     | Primary keywords                          | Supporting keywords                                                                 |
| ----------------------- | ----------------------------------------- | ----------------------------------------------------------------------------------- |
| `/`                     | premium website design studio UAE / Dubai | premium design agency, best website design agency, website design prices UAE        |
| `/website-design-dubai` | website design in Dubai                   | premium website design Dubai, web design company Dubai, premium design studio Dubai |
| `/website-design-uae`   | website design in UAE                     | premium website design UAE, best website design agency UAE, web design Abu Dhabi    |
| `/3d-website-design`    | 3D website, 3D website design             | 3D website design Dubai/UAE, immersive website, WebGL website                       |

Keywords appear naturally in: `<title>`, meta description, H1, the first paragraph, at least one H2, FAQ questions, internal link text and JSON-LD. No keyword stuffing: Google's spam policies penalise it.

**Honesty rules followed in the copy:**

- The studio is in **Abu Dhabi**. Dubai pages say "serving Dubai" and never claim a Dubai address (a false address can get a Google Business Profile suspended).
- "Best website design agency" is targeted through a genuinely useful FAQ ("How do I choose the best website design agency for my brand?") rather than an unprovable claim.
- No fake ratings or reviews in structured data. Google ignores or penalises self-served review markup for local businesses.

## Implemented on-site

### Technical

| Item                                                                                   | Where                                                   |
| -------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| Static pre-rendering (HTML available to every crawler)                                 | all routes                                              |
| Canonical URL on every page                                                            | `lib/seo.ts → buildMetadata`                            |
| `hreflang` `en-AE` + `x-default`                                                       | `buildMetadata`                                         |
| `robots` meta incl. `max-image-preview: large`                                         | `app/layout.tsx`                                        |
| `/sitemap.xml` generated from routes                                                   | `app/sitemap.ts`                                        |
| `/robots.txt` with sitemap                                                             | `app/robots.ts`                                         |
| `/llms.txt` summary for AI assistants (ChatGPT, Perplexity, Gemini, Claude)            | `app/llms.txt/route.ts`                                 |
| Web app manifest, favicon, Apple touch icon                                            | `app/manifest.ts`, `app/icon.svg`, `app/apple-icon.png` |
| 301/308 redirects for keyword variants (`/web-design-dubai` → `/website-design-dubai`) | `next.config.ts`                                        |
| Real 404 status for unknown URLs                                                       | `[slug]` uses `dynamicParams = false`                   |
| HTTPS/HSTS and security headers                                                        | `next.config.ts`                                        |
| Long-term caching for fonts and images                                                 | `next.config.ts`                                        |
| Geo meta (`geo.region AE-AZ`, `geo.position`)                                          | `app/layout.tsx`                                        |
| `lang="en-AE"`; Arabic text marked `lang="ar" dir="rtl"`                               | layout, Hero                                            |

### Core Web Vitals

- Self-hosted fonts with `next/font` (preload + size-adjusted fallbacks → no layout shift).
- 103 kB first-load JS; Three.js and GSAP are code-split and loaded after the page is interactive.
- 3D quality adapts to the device; canvases only animate while visible.
- Intro plays once per session; returning visitors see content almost immediately.
- `prefers-reduced-motion` respected.

### Structured data (JSON-LD)

| Type                                         | Page                 | Purpose                                                                     |
| -------------------------------------------- | -------------------- | --------------------------------------------------------------------------- |
| `Organization` + `ProfessionalService`       | all                  | Name, logo, phone, email, address, geo, area served, price range, languages |
| `WebSite`                                    | all                  | Site entity for sitelinks                                                   |
| `WebPage`                                    | all                  | Page entity linked to the organisation                                      |
| `Service` + `OfferCatalog` (3 offers in AED) | home                 | Packages and prices                                                         |
| `Service` + `AggregateOffer`                 | landing pages        | Service per keyword page                                                    |
| `FAQPage`                                    | home + landing pages | Questions and answers                                                       |
| `BreadcrumbList`                             | landing pages        | Breadcrumb trail in results                                                 |

Validate after deploy with the [Rich Results Test](https://search.google.com/test/rich-results) and the [Schema Markup Validator](https://validator.schema.org/).

> Since 2023 Google only shows FAQ rich results for well-known government and health sites. The `FAQPage` markup is still valid, helps other engines and AI answers, and costs nothing.

### Content and semantics

- One H1 per page containing the primary keyword (on the home page it is the eyebrow line; the large "Websites with gravity." headline is decorative text).
- Logical H2/H3 hierarchy, landmarks (`header`, `nav`, `main`, `footer`), breadcrumbs, `address`.
- ~1,500 words of crawlable copy on the home page; 600+ unique words per landing page.
- Internal links: footer "Explore" links to every landing page; each landing page links to the others and back home.
- Social sharing: 1200×630 Open Graph and Twitter images under 100 KB (WhatsApp skips previews over ~300 KB, which matters in the UAE).

### Conversion tracking

Every WhatsApp, call, email and plan button has a `data-track` attribute. With `NEXT_PUBLIC_GA_MEASUREMENT_ID` set, clicks are sent to GA4 as `generate_lead_click` with the CTA name and page. Mark it as a key event in GA4 to see which pages and keywords bring enquiries.

## Post-launch checklist

### Week 1

- [ ] Deploy on the final domain and set `NEXT_PUBLIC_SITE_URL` (canonicals, sitemap and schema use it).
- [ ] Pick one host (`asteroid.design` **or** `www.asteroid.design`) and 301-redirect the other.
- [ ] Google Search Console: verify (env var), submit `/sitemap.xml`, request indexing for the four URLs.
- [ ] Bing Webmaster Tools: verify, submit sitemap (Bing also feeds ChatGPT search and Copilot).
- [ ] Run PageSpeed Insights on mobile for each page; keep LCP < 2.5 s, CLS < 0.1, INP < 200 ms.
- [ ] Validate structured data (links above).

### Local SEO (largest impact for "website design in Dubai/UAE")

- [ ] Create and verify a **Google Business Profile** at the real Abu Dhabi address, category "Website designer", service area Dubai, Abu Dhabi, Sharjah. Use exactly the same name, phone and website as the site (NAP consistency).
- [ ] Ask every client for a Google review, mentioning the service and city naturally.
- [ ] Add the studio to Apple Business Connect and Bing Places.
- [ ] List on reputable directories with identical NAP: Clutch, GoodFirms, DesignRush, Sortlist, Yellow Pages UAE, Connect.ae.
- [ ] Add profile URLs to `site.social` in `src/config/site.ts` (becomes `sameAs` in schema).

### Authority

- [ ] Submit the site to Awwwards, CSS Design Awards and FWA (strong design-industry backlinks).
- [ ] Publish case studies as soon as client work is live (replace the Lab concepts or add a `/work` section).
- [ ] Earn links from UAE business media, partners and suppliers; avoid paid link schemes.

### Content (monthly)

- [ ] Add one helpful article per month targeting a question clients ask (e.g. "How much does a website cost in Dubai in 2027?", "3D websites: are they worth it?"). Each should link to the relevant landing page.
- [ ] Consider an **Arabic version** (`/ar`) with real Arabic copy: low competition for Arabic queries in the UAE. Add `hreflang="ar-AE"` alternates when it exists.
- [ ] Add landing pages only when they have genuinely unique content (e.g. `/website-design-abu-dhabi`, `/ecommerce-website-design-dubai`). Thin duplicate city pages hurt rankings.

### Monitor

- Search Console → Performance: impressions and position for each target keyword, monthly.
- GA4 → key events: WhatsApp/call/email clicks by landing page.
