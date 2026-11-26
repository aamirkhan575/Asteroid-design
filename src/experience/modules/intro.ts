import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Runtime } from "../core/runtime";
import { qs, qsa } from "../core/dom";
import { presetFor } from "../webgl/presets";

const SEEN_KEY = "asteroid:intro-seen";

/**
 * Intro: loader counter, curtain wipe, asteroid fly-in and hero reveal.
 * Plays in full once per browser session; repeat views get a fast version (better LCP for returning visitors).
 */
export function initIntro(rt: Runtime): void {
  const root = document.documentElement;
  const loader = qs("#loader");
  const number = qs("#ldNum");
  const bar = qs("#ldBar");
  const chrome = qsa(".nav, .hud, .wa-float");
  const heroChars = qsa(".hero-title .ch");
  const heroFade = qsa("[data-hero-fade]");
  const finish = () => {
    root.classList.remove("is-loading");
    if (loader) loader.style.display = "none";
    ScrollTrigger.refresh();
  };
  rt.life.add(() => root.classList.remove("is-loading"));

  let seen = false;
  try {
    seen = sessionStorage.getItem(SEEN_KEY) === "1";
    sessionStorage.setItem(SEEN_KEY, "1");
  } catch {
    /* storage unavailable */
  }

  const fast = rt.env.reducedMotion || seen || !loader;
  const home = presetFor(rt.currentScene, rt.env.isMobile());
  // Start far away; the timeline below flies it in.
  Object.assign(rt.scene, { ...home, rz: -40, scale: 0.25, rx: home.rx * 0.3 });

  if (heroChars.length) gsap.set(heroChars, { yPercent: 120 });
  if (heroFade.length) gsap.set(heroFade, { y: 30, opacity: 0 });
  gsap.set(chrome, { opacity: 0 });

  const counter = { value: 0 };
  const tl = gsap.timeline({ paused: true });
  if (loader && number && bar) {
    tl.set(loader, { clipPath: "inset(0 0 0% 0)" })
      .to(counter, {
        value: 100,
        duration: fast ? 0.35 : 1.6,
        ease: "power2.inOut",
        onUpdate: () => {
          number.textContent = String(Math.round(counter.value)).padStart(3, "0");
          bar.style.transform = `scaleX(${counter.value / 100})`;
        },
      })
      .to(number, { yPercent: -110, duration: fast ? 0.3 : 0.6, ease: "expo.in" }, "+=.05")
      .to(loader, { clipPath: "inset(0 0 100% 0)", duration: fast ? 0.6 : 1, ease: "expo.inOut" }, "-=.15");
  }
  tl.add(finish)
    // Fly the asteroid in to whichever section is on screen now (the visitor may have scrolled already).
    .add(() => {
      gsap.to(rt.scene, {
        ...presetFor(rt.currentScene, rt.env.isMobile()),
        duration: rt.env.reducedMotion ? 0.01 : 2.6,
        ease: "expo.out",
        overwrite: "auto",
      });
    }, "-=.6")
    .to(chrome, { opacity: 1, duration: 1.2 }, "<");
  if (heroChars.length)
    tl.to(heroChars, { yPercent: 0, duration: 1.4, stagger: 0.035, ease: "expo.out" }, "<-.3");
  if (heroFade.length)
    tl.to(heroFade, { y: 0, opacity: 1, duration: 1.2, stagger: 0.1, ease: "expo.out" }, "<.7");

  const fonts = document.fonts ? document.fonts.ready : Promise.resolve();
  Promise.race([fonts, new Promise((resolve) => setTimeout(resolve, 1500))]).then(() => {
    if (!rt.life.disposed) tl.play();
  });
  // Never trap a visitor behind the loader.
  rt.life.timeout(() => {
    if (root.classList.contains("is-loading")) tl.progress(1);
  }, 7000);
  rt.life.add(() => tl.kill());
}
