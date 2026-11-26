import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Runtime } from "../core/runtime";
import { qs, qsa } from "../core/dom";

/** Animated open/close for native <details> FAQs (they still work without JS). */
export function initFaq(rt: Runtime): void {
  qsa<HTMLDetailsElement>(".faq-list details").forEach((details) => {
    const summary = qs("summary", details);
    const body = qs(".faq-a", details);
    if (!summary || !body) return;
    rt.life.on<MouseEvent>(summary, "click", (e) => {
      e.preventDefault();
      if (details.open) {
        gsap.to(body, {
          height: 0,
          duration: 0.5,
          ease: "power3.inOut",
          onComplete: () => {
            details.open = false;
            gsap.set(body, { clearProps: "height" });
            ScrollTrigger.refresh();
          },
        });
      } else {
        details.open = true;
        gsap.from(body, {
          height: 0,
          duration: 0.6,
          ease: "power3.out",
          onComplete: () => ScrollTrigger.refresh(),
        });
      }
    });
  });
}
