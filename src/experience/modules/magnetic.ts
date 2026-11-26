import { gsap } from "gsap";
import type { Runtime } from "../core/runtime";
import { qsa } from "../core/dom";

/** Elements with .magnetic lean toward the cursor and spring back. */
export function initMagnetic(rt: Runtime): void {
  if (!rt.env.finePointer || rt.env.reducedMotion) return;
  qsa(".magnetic").forEach((el) => {
    rt.life.on<PointerEvent>(el, "pointermove", (e) => {
      const r = el.getBoundingClientRect();
      gsap.to(el, {
        x: (e.clientX - r.left - r.width / 2) * 0.28,
        y: (e.clientY - r.top - r.height / 2) * 0.38,
        duration: 0.5,
        ease: "power3.out",
      });
    });
    rt.life.on(el, "pointerleave", () =>
      gsap.to(el, { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1,.4)" }),
    );
  });
}
