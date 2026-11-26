import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Runtime } from "../core/runtime";
import { qs, qsa } from "../core/dom";
import { presetFor } from "../webgl/presets";

/**
 * Scroll choreography: each <section data-scene="..."> moves the asteroid to its preset when it enters.
 * Also pins the Process section and scrolls its cards horizontally on wide screens.
 */
export function initScenes(rt: Runtime): void {
  const { env } = rt;

  rt.setScene = (name: string) => {
    if (name === rt.currentScene) return;
    rt.currentScene = name;
    gsap.to(rt.scene, {
      ...presetFor(name, env.isMobile()),
      duration: env.reducedMotion ? 0.01 : 2.4,
      ease: "power3.inOut",
      overwrite: "auto",
    });
    rt.sound.whoosh(name === "process" || name === "contact" ? 0.32 : 0.14, name === "process" ? 2.2 : 1.6);
    rt.onSceneChange.forEach((listener) => listener(name));
  };
  rt.life.add(() => gsap.killTweensOf(rt.scene));

  // Horizontal process track (pinned) on wide screens.
  const track = qs("#processTrack");
  if (track) {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
      gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: "#process",
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onToggle: (self) => self.isActive && rt.setScene("process"),
          onUpdate: (self) => gsap.set("#procBar", { scaleX: self.progress }),
        },
      });
    });
    rt.life.add(() => mm.revert());
  }

  // Scene triggers are created after pins so their positions account for pin spacing.
  qsa("[data-scene]").forEach((section, index) => {
    const name = section.dataset.scene ?? "hero";
    ScrollTrigger.create({
      trigger: section,
      start: index === 0 ? "top top" : "top 58%",
      end: "bottom 42%",
      onToggle: (self) => self.isActive && rt.setScene(name),
    });
  });
}
