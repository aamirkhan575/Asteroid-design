# Deployment

The site is fully static at runtime (every route is pre-rendered), so it can be deployed anywhere Next.js runs.

## Environment variables

| Variable                               | Required             | Purpose                                                              |
| -------------------------------------- | -------------------- | -------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`                 | **Yes** (production) | Canonical origin, e.g. `https://asteroid.design`. No trailing slash. |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID`        | No                   | GA4 ID (`G-XXXXXXX`). Analytics is off when empty.                   |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | No                   | Google Search Console HTML-tag code                                  |
| `NEXT_PUBLIC_BING_SITE_VERIFICATION`   | No                   | Bing Webmaster Tools code                                            |

`NEXT_PUBLIC_*` values are baked in at build time: redeploy after changing them.

## Vercel (recommended)

1. Push the repository to GitHub.
2. In Vercel, **Add New → Project**, import the repo. Framework preset: Next.js (auto-detected).
3. Add the environment variables above for the **Production** environment.
4. Deploy, then **Settings → Domains**: add `asteroid.design` and `www.asteroid.design`, and set one to redirect to the other (match `NEXT_PUBLIC_SITE_URL`).

Preview deployments get `X-Robots-Tag: noindex` from Vercel automatically, so they never compete with production in search.

## Self-hosting (Node)

```bash
npm ci
NEXT_PUBLIC_SITE_URL=https://asteroid.design npm run build
npm run start            # serves on port 3000; put Nginx/Caddy with HTTPS in front
```

Make sure the reverse proxy:

- serves HTTPS and redirects HTTP → HTTPS
- redirects the non-canonical host (`www` or bare) with a 301
- enables gzip or brotli

## After every deploy

- [ ] `https://<domain>/robots.txt` and `/sitemap.xml` show the production domain
- [ ] View source on `/`: canonical and `og:url` use the production domain
- [ ] WhatsApp links open a chat with +971 55 283 0119
- [ ] PageSpeed Insights (mobile) on `/` and one landing page
- [ ] See the post-launch checklist in [`SEO.md`](SEO.md)
