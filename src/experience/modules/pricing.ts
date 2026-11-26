import { gsap } from "gsap";
import type { Runtime } from "../core/runtime";
import { qs, qsa } from "../core/dom";
import { prefillBrief } from "./brief";

/** 3D tilt + spotlight on price cards; plan buttons pre-fill the brief and scroll to it. */
export function initPricing(rt: Runtime): void {
  const { life, env } = rt;

  qsa(".price").forEach((card) => {
    life.on<PointerEvent>(card, "pointermove", (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      card.style.setProperty("--mx", `${px * 100}%`);
      card.style.setProperty("--my", `${py * 100}%`);
      if (env.finePointer && !env.reducedMotion) {
        gsap.to(card, {
          rotateY: (px - 0.5) * 8,
          rotateX: -(py - 0.5) * 8,
          duration: 0.6,
          ease: "power3.out",
        });
      }
    });
    life.on(card, "pointerleave", () =>
      gsap.to(card, { rotateY: 0, rotateX: 0, duration: 1, ease: "elastic.out(1,.5)" }),
    );
  });

  // Buttons carrying data-brief-* pre-select the contact form when it exists on this page.
  qsa<HTMLAnchorElement>("[data-brief-type], [data-brief-budget]").forEach((link) => {
    life.on<MouseEvent>(link, "click", (e) => {
      if (!qs("#brief")) return;
      e.preventDefault();
      prefillBrief(link.dataset.briefType, link.dataset.briefBudget);
      gsap.to(window, {
        scrollTo: { y: "#contact", autoKill: false },
        duration: env.reducedMotion ? 0 : 1.8,
        ease: "power3.inOut",
      });
    });
  });
}
