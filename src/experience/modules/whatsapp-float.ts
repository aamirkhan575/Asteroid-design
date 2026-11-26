import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Runtime } from "../core/runtime";
import { qs } from "../core/dom";

/** The floating WhatsApp button briefly shows its label the first time pricing comes into view. */
export function initWhatsAppFloat(rt: Runtime): void {
  const button = qs("#waFloat");
  const trigger = qs("#pricing") ?? qs(".lp-pricing");
  if (!button || !trigger) return;
  ScrollTrigger.create({
    trigger,
    start: "top 60%",
    once: true,
    onEnter: () => {
      button.classList.add("is-peek");
      rt.life.timeout(() => button.classList.remove("is-peek"), 3800);
    },
  });
}
