# Asteroid Design Studio Website

Marketing website for **Asteroid**, a premium website design studio in Abu Dhabi serving Dubai, the UAE and the GCC.
Built with **Next.js 15 (App Router)**, **TypeScript**, **Three.js** and **GSAP**.

- Every page is pre-rendered as static HTML (fast, fully crawlable by Google, Bing and AI search).
- An interactive layer (WebGL asteroid, generative sound, scroll choreography, micro-interactions) loads after the page is readable.
- Complete technical SEO: metadata, canonical URLs, Open Graph, JSON-LD structured data, sitemap, robots, `llms.txt` and keyword landing pages.

| Contact used on the site |                    |
| ------------------------ | ------------------ |
| Phone & WhatsApp         | +971 55 283 0119   |
| Email (inquiries)        | hi@asteroid.design |
| Studio                   | Abu Dhabi, UAE     |

All of these live in **one file**: `src/config/site.ts`.

---

## Quick start

Requirements: **Node.js 20.9+** (22 recommended, see `.nvmrc`).

```bash
npm install
cp .env.example .env.local   # then set NEXT_PUBLIC_SITE_URL
npm run dev                  # http://localhost:3000
```

| Script              | What it does                                  |
| ------------------- | --------------------------------------------- |
| `npm run dev`       | Development server with hot reload            |
| `npm run build`     | Production build (also lints and type-checks) |
| `npm run start`     | Serve the production build                    |
| `npm run lint`      | ESLint (Next.js + TypeScript rules)           |
| `npm run typecheck` | TypeScript only                               |
| `npm run format`    | Prettier                                      |

---

## Project structure

```
asteroid-website/
├── docs/                       In-depth guides (architecture, SEO, content, deployment)
├── public/                     Static files served as-is (add images here)
├── src/
│   ├── app/                    Routes (Next.js App Router)
│   │   ├── layout.tsx          Root layout: fonts, global metadata, header, footer, JSON-LD
│   │   ├── page.tsx            Home page
│   │   ├── [slug]/page.tsx     Keyword landing pages (generated from content/landing-pages.ts)
│   │   ├── not-found.tsx       404 page
│   │   ├── sitemap.ts          /sitemap.xml
│   │   ├── robots.ts           /robots.txt
│   │   ├── manifest.ts         /manifest.webmanifest
│   │   ├── llms.txt/route.ts   /llms.txt (summary for AI assistants)
│   │   ├── fonts.ts            Self-hosted fonts via next/font
│   │   └── icon.svg, apple-icon.png, opengraph-image.jpg, twitter-image.jpg
│   │
│   ├── config/site.ts          Business details: name, phone, WhatsApp, email, address, prices
│   ├── content/                All copy as typed data (edit text here, not in components)
│   │   ├── home.ts             Hero, services, process, lab, pricing plans, FAQs
│   │   ├── landing-pages.ts    SEO landing pages (Dubai, UAE, 3D websites)
│   │   ├── markets.ts          GCC cities (marquee + footer radar)
│   │   ├── navigation.ts       Menus
│   │   └── types.ts            Content types
│   │
│   ├── components/             React Server Components (render HTML, no client JS)
│   │   ├── layout/             Header, mobile menu, loader, HUD, cursor, floating WhatsApp
│   │   ├── sections/           Home page sections (Hero, Services, Pricing, Faq, Contact, ...)
│   │   ├── landing/            Landing page template
│   │   ├── footer/             "Mission control" footer
│   │   ├── seo/                JSON-LD and Analytics
│   │   └── ui/                 Buttons, icons, labels, split text
│   │
│   ├── experience/             Client-only interactive layer (progressive enhancement)
│   │   ├── Experience.tsx      The only client component; boots the layer after hydration
│   │   ├── boot.ts             Creates the shared runtime and starts every module
│   │   ├── core/               Lifecycle (cleanup), DOM helpers, environment, shared types
│   │   ├── webgl/              Three.js scene, GLSL shaders, per-section scene presets
│   │   ├── audio/              Generative Web Audio soundtrack
│   │   └── modules/            One file per behaviour (cursor, scenes, pricing, terminal, ...)
│   │
│   ├── lib/                    Pure helpers: SEO builders, contact links, geo maths
│   ├── styles/                 Global CSS split by area (tokens, base, chrome, sections, ...)
│   └── assets/fonts/           Font files (Syne, Instrument Serif, IBM Plex Sans Arabic)
│
├── next.config.ts              Security headers, caching, redirects
├── eslint.config.mjs           Lint rules
└── .env.example                Environment variables
```

### How the pieces fit

1. **Content** (`src/content`, `src/config`) is plain typed data.
2. **Components** (`src/components`) turn that data into semantic HTML on the server.
3. **Experience** (`src/experience`) finds that HTML by `id`/`data-*` attributes and brings it to life in the browser.

Each layer only depends on the one before it. Read [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) before changing the experience layer.

---

## Common tasks

| I want to...                                  | Edit                                                                                         |
| --------------------------------------------- | -------------------------------------------------------------------------------------------- |
| Change phone, WhatsApp, email or address      | `src/config/site.ts`                                                                         |
| Change prices or package features             | `src/content/home.ts` → `plans`                                                              |
| Edit any home page text or FAQ                | `src/content/home.ts`                                                                        |
| Add a new SEO landing page                    | Append to `src/content/landing-pages.ts` (route, sitemap, metadata and schema are automatic) |
| Add social profiles (adds `sameAs` to schema) | `src/config/site.ts` → `social`                                                              |
| Turn on Google Analytics                      | Set `NEXT_PUBLIC_GA_MEASUREMENT_ID`                                                          |
| Verify Google Search Console / Bing           | Set `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` / `NEXT_PUBLIC_BING_SITE_VERIFICATION`            |
| Move the asteroid in a section                | `src/experience/webgl/presets.ts`                                                            |
| Change colours or fonts                       | `src/styles/tokens.css`, `src/app/fonts.ts`                                                  |

More detail in [`docs/CONTENT.md`](docs/CONTENT.md).

## Documentation

- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md): rendering model, experience layer, adding modules
- [`docs/SEO.md`](docs/SEO.md): keyword strategy, everything implemented, post-launch checklist
- [`docs/CONTENT.md`](docs/CONTENT.md): editing copy, prices, landing pages
- [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md): Vercel and self-hosting, domain, environment variables
