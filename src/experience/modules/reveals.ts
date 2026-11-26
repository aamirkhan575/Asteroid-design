import { gsap } from "gsap";
import type { Runtime } from "../core/runtime";
import { qs, qsa } from "../core/dom";

/**
 * Text and block reveals. Words are split on the server (components/ui/SplitText.tsx);
 * here we only animate them.
 */
export function initReveals(rt: Runtime): void {
  if (rt.env.reducedMotion) return;

  qsa("[data-split]").forEach((heading) => {
    gsap.from(qsa(".wi", heading), {
      yPercent: 115,
      rotate: 4,
      duration: 1.3,
      stagger: 0.06,
      ease: "expo.out",
      scrollTrigger: { trigger: heading, start: "top 86%" },
    });
  });

  qsa("[data-split-line]").forEach((line, i) => {
    gsap.from(qs(".wi", line), {
      yPercent: 110,
      duration: 1.5,
      ease: "expo.out",
      delay: (i % 2) * 0.1,
      scrollTrigger: { trigger: line, start: "top 90%" },
    });
  });

  qsa("[data-reveal]").forEach((el) => {
    gsap.from(el, {
      y: 50,
      opacity: 0,
      duration: 1.3,
      ease: "expo.out",
      scrollTrigger: { trigger: el, start: "top 90%" },
    });
  });

  qsa(".svc").forEach((row, i) => {
    gsap.from(row, {
      y: 40,
      opacity: 0,
      duration: 1.1,
      ease: "expo.out",
      delay: (i % 3) * 0.05,
      scrollTrigger: { trigger: row, start: "top 92%" },
    });
  });

  // Manifesto: words brighten as you scroll through it.
  const manifesto = qs("#manifesto");
  if (manifesto) {
    const words = qsa(".mw", manifesto);
    gsap.set(words, { opacity: 0.14 });
    gsap.to(words, {
      opacity: 1,
      stagger: 0.12,
      ease: "none",
      scrollTrigger: { trigger: manifesto, start: "top 78%", end: "bottom 48%", scrub: true },
    });
  }

  // Hero headline drifts up and fades as you leave the hero.
  if (qs(".hero-title")) {
    gsap.to(".hero-title", {
      yPercent: -18,
      opacity: 0.2,
      ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
    });
  }

  // Prices count up.
  qsa("[data-price]").forEach((el) => {
    const end = Number(el.dataset.price);
    const counter = { value: 0 };
    gsap.to(counter, {
      value: end,
      duration: 1.8,
      ease: "expo.out",
      scrollTrigger: { trigger: el, start: "top 90%" },
      onUpdate: () => {
        el.textContent = Math.round(counter.value).toLocaleString("en-US");
      },
      onComplete: () => {
        el.textContent = end.toLocaleString("en-US");
      },
    });
  });
}
