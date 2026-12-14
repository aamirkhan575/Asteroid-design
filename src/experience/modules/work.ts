import { gsap } from "gsap";
import type { Runtime } from "../core/runtime";
import { qs, qsa } from "../core/dom";

/** Stacked header offset: must match `.work-item { top }` in styles/sections.css. */
const STACK_TOP = 76;

/**
 * Work section: projects stack as you scroll (wide screens), and hovering a project
 * scrolls its screenshot inside the browser frame while a soft light follows the cursor.
 */
export function initWork(rt: Runtime): void {
  const items = qsa(".work-item");
  if (!items.length) return;

  // Stacking: the project underneath shrinks and darkens as the next one slides over it.
  const mm = gsap.matchMedia();
  mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
    items.forEach((item, i) => {
      const next = items[i + 1];
      const inner = qs(".work-inner", item);
      if (next && inner) {
        gsap.to(inner, {
          scale: 0.92,
          "--dim": 0.82,
          ease: "none",
          scrollTrigger: { trigger: next, start: "top bottom", end: `top ${STACK_TOP}px`, scrub: true },
        });
      }
      const frame = qs(".work-shot", item);
      if (frame) {
        gsap.from(frame, {
          scale: 1.12,
          yPercent: 3,
          duration: 1.6,
          ease: "expo.out",
          scrollTrigger: { trigger: item, start: "top 85%" },
        });
      }
    });
  });
  rt.life.add(() => mm.revert());

  // Hover: scroll the screenshot (travel and duration scale with the image height).
  qsa<HTMLAnchorElement>(".work-link").forEach((link) => {
    const cover = qs(".work-cover", link);
    const frame = qs(".work-shot", link);
    const shot = qs<HTMLImageElement>(".work-shot img", link);
    if (!cover || !frame || !shot) return;

    rt.life.on<PointerEvent>(link, "pointermove", (e) => {
      const r = cover.getBoundingClientRect();
      cover.style.setProperty("--mx", `${e.clientX - r.left}px`);
      cover.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
    rt.life.on(link, "pointerenter", () => {
      if (rt.env.reducedMotion || !rt.env.finePointer) return;
      const travel = Math.max(0, Math.min(shot.offsetHeight - frame.offsetHeight, frame.offsetHeight * 2.4));
      link.style.setProperty("--pan", `${-travel}px`);
      link.style.setProperty("--pan-time", `${Math.max(3, travel / 160).toFixed(1)}s`);
      link.classList.add("is-panning");
    });
    rt.life.on(link, "pointerleave", () => link.classList.remove("is-panning"));
  });
}
