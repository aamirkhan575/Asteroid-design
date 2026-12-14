# Architecture

## Goals

1. **Every word is in the HTML.** Search engines and AI crawlers see the full content without running JavaScript.
2. **The experience never blocks the page.** WebGL, sound and animation load after the content is visible.
3. **Small, single-purpose files.** A developer can find and change one behaviour without reading the rest.
4. **Clean teardown.** Everything the experience creates is disposed, so React Strict Mode and hot reload behave.

## Rendering model

```
Request ─► Static HTML (pre-rendered at build time by React Server Components)
              │
              ├─ <script> in <head> adds `js` + `is-loading` classes (before paint)
              ├─ CSS + self-hosted fonts (preloaded by next/font)
              └─ <Experience /> (the only client component)
                    │  after hydration
                    ▼
                 import("./boot")            ← separate chunk (GSAP + modules)
                    │
                    ├─ modules start on the existing DOM
                    └─ import("./webgl/scene") ← separate chunk (Three.js), never blocks paint
```

- All routes are static (`○`/`●` in the build output). There is no server runtime requirement beyond serving files.
- Components in `src/components` are **server components**. They have no state and ship no JavaScript.
- `src/experience/Experience.tsx` is the **only** `"use client"` file.

### Progressive enhancement

Without JavaScript the site still works: content is readable, FAQs open (native `<details>`), the WhatsApp/email buttons open with a default message, links navigate. The loader only exists when JS runs (`html:not(.js) #loader { display: none }`).

## The experience layer

```
src/experience/
├── Experience.tsx        mounts/unmounts the layer
├── boot.ts               builds the Runtime, starts modules, lazy-loads WebGL
├── core/
│   ├── lifecycle.ts      listeners, timers, observers, frame callbacks → auto cleanup
│   ├── runtime.ts        the shared Runtime type
│   ├── env.ts            pointer type, reduced motion, mobile
│   ├── dom.ts            qs / qsa / cssVar
│   └── math.ts           lerp / clamp
├── webgl/
│   ├── scene.ts          Three.js scene (asteroid, belt, stars, post-processing)
│   ├── shaders.ts        GLSL strings
│   └── presets.ts        asteroid position/heat/colour per section
├── audio/sound-engine.ts generative Web Audio soundtrack
└── modules/              one behaviour per file
```

### The Runtime

Every module receives one object:

```ts
type Runtime = {
  life: Lifecycle;           // register listeners/timers/frame callbacks here
  env: Env;                  // finePointer, reducedMotion, isMobile()
  sound: SoundEngine;
  mouse: {...};              // pointer position (raw + smoothed)
  scroll: { velocity };      // smoothed scroll speed
  scene: SceneState;         // values the WebGL scene reads every frame
  gl: GlApi | null;          // set once WebGL has loaded
  currentScene; setScene(); onSceneChange;
};
```

Modules never import each other's state; they share through the Runtime. (The one exception is `pricing.ts` calling `prefillBrief()` from `brief.ts`.)

### Module rules

- **Null-safe:** look up your markup with `qs()`; if it is not on this page, `return`. The same boot runs on the home page and on landing pages.
- **Register everything on `rt.life`:** `life.on(...)`, `life.interval(...)`, `life.tick(...)`, `life.observe(...)`. Never call `addEventListener` or `gsap.ticker.add` directly.
- **GSAP tweens and ScrollTriggers** created synchronously inside `init*` are captured by `gsap.context` in `boot.ts` and reverted on dispose.
- **Respect `env.reducedMotion`:** skip or shorten motion.

### Adding a module

```ts
// src/experience/modules/my-feature.ts
import type { Runtime } from "../core/runtime";
import { qs } from "../core/dom";

export function initMyFeature(rt: Runtime): void {
  const el = qs("#my-feature");
  if (!el) return;
  rt.life.on(el, "click", () => rt.sound.tick());
  rt.life.tick((time, dt) => {
    /* per-frame work */
  });
}
```

Then call `initMyFeature(rt)` inside the `gsap.context` block in `boot.ts`.

### Scroll scenes

Any element with `data-scene="name"` moves the asteroid to `presetFor(name)` (see `webgl/presets.ts`) when it scrolls into view. Add a new preset there to give a section its own composition. Mobile overrides live in the same file.

### Performance budget

- First Load JS for every route: ~103 kB (React + Next). GSAP and Three.js are loaded afterwards in their own chunks.
- WebGL quality adapts: lower geometry detail, fewer particles and a lower pixel ratio on mobile.
- Canvas animations (footer radar and wordmark) only run while visible (IntersectionObserver).
- Work screenshots go through `next/image` (AVIF/WebP, responsive sizes, lazy loading).
- The intro plays in full once per browser session; repeat views get a fast version.

## Navigation

Links between pages are plain `<a>` elements (full page loads), not `next/link`. The WebGL scene and scroll triggers are mounted once per document; a fresh load per page keeps them simple and leak-free. Pages are static and cached, so navigation is still fast. The ESLint rule `@next/next/no-html-link-for-pages` is disabled for this reason.

In-page links (`/#pricing` while on `/`) are intercepted by `modules/navigation.ts` for smooth scrolling.

## Styles

Global CSS, imported in order in `app/layout.tsx`:

| File             | Contains                                                          |
| ---------------- | ----------------------------------------------------------------- |
| `tokens.css`     | colours, fonts, spacing, easing                                   |
| `base.css`       | reset, base elements, shared section styles                       |
| `chrome.css`     | loader, cursor, nav, buttons, HUD, mobile menu, floating WhatsApp |
| `sections.css`   | home page sections                                                |
| `landing.css`    | landing pages and 404                                             |
| `footer.css`     | mission control footer                                            |
| `responsive.css` | breakpoints for the above, kept together                          |

Class names are short and section-scoped (`.svc`, `.price`, `.lp-card`). If the team prefers CSS Modules later, migrate one section at a time; the experience layer only relies on `id`s and `data-*` attributes, plus the classes listed at the top of each module.
