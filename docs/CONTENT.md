# Editing content

All copy lives in typed TypeScript files. You do not need to touch components to change text, prices or pages. TypeScript will flag a missing field before the site builds.

## Business details: `src/config/site.ts`

```ts
contact: {
  phoneDisplay: "+971 55 283 0119",  // shown on the page
  phoneE164: "+971552830119",        // used for tel: links and schema
  whatsapp: "971552830119",          // used for wa.me links (no "+")
  email: "hi@asteroid.design",
},
```

Updating these three numbers changes the header menu, contact section, footer, floating WhatsApp button, terminal, JSON-LD and `llms.txt`.

## Home page: `src/content/home.ts`

| Export          | Section                                                           |
| --------------- | ----------------------------------------------------------------- |
| `hero`          | H1 (keyword line), Arabic line, display headline, intro paragraph |
| `manifesto`     | Studio statement and the four facts                               |
| `services`      | Six service rows (`hue` tints the 3D asteroid on hover)           |
| `processPhases` | Four process cards                                                |
| `labProjects`   | Lab concept cards (`art` picks the generative artwork)            |
| `plans`         | Pricing packages (also used in JSON-LD offers and `llms.txt`)     |
| `homeFaqs`      | FAQ (also used in `FAQPage` JSON-LD)                              |
| `contact`       | Brief builder options                                             |

### Headings with italic emphasis

Headings use `{ lead, em, after }`:

```ts
{ lead: "What we put", em: "into orbit" }  // → What we put *into orbit*
```

## Landing pages: `src/content/landing-pages.ts`

To add a page, append an object:

```ts
{
  slug: "website-design-abu-dhabi",                 // → /website-design-abu-dhabi
  metaTitle: "Website Design in Abu Dhabi | ...",   // ≤ 60 characters
  metaDescription: "...",                           // ≤ 155 characters
  keywords: ["website design Abu Dhabi", ...],
  breadcrumb: "Website design in Abu Dhabi",
  eyebrow: "Website design · Abu Dhabi",
  h1: { lead: "Website design", em: "in Abu Dhabi" },
  lede: "...",
  intro: { title: {...}, paragraphs: ["...", "..."] },
  features: { title: {...}, items: [{ title, body }, ...] },
  faqs: [{ question, answer }, ...],
  serviceType: "Website design",
  areaServed: ["Abu Dhabi", "United Arab Emirates"],
  scene: "hero",                                     // "contact" = hot asteroid
}
```

The route, sitemap entry, metadata, canonical, breadcrumbs, JSON-LD, footer link and related links are created automatically.

**Write unique copy for every page** (at least 500 words that are not copied from another page). Near-duplicate city pages are treated as doorway pages by Google.

## Copy guidelines

- Write for the reader first; place the keyword where it reads naturally (title, H1, first paragraph, one H2).
- Short, direct sentences. Active voice. Specific over clever.
- Never claim things that are not true (addresses, awards, client counts, reviews).
- Prices: UAE dirhams, state that they exclude 5% VAT.

## Images

There are no photos yet. When adding case studies or team photos, place them in `public/` and use `next/image` with descriptive `alt` text, for example "Homepage design for a Dubai real estate developer", not "image1".
