import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Runtime } from "../core/runtime";
import { qs, qsa } from "../core/dom";

/** Map a scene to the nav item it belongs to. */
const NAV_FOR_SCENE: Record<string, string> = {
  manifesto: "studio",
  services: "services",
  process: "process",
  lab: "lab",
  pricing: "pricing",
  faq: "pricing",
  contact: "contact",
};

/** Smooth in-page scrolling, the mobile menu, hide-on-scroll header and active link states. */
export function initNavigation(rt: Runtime): void {
  const { life, env } = rt;

  // Smooth scroll for "/#section" links when the section exists on this page; otherwise normal navigation.
  qsa<HTMLAnchorElement>("a[data-scroll]").forEach((link) => {
    life.on<MouseEvent>(link, "click", (e) => {
      const url = new URL(link.href, window.location.href);
      if (url.pathname !== window.location.pathname) return;
      const hash = url.hash || "#top";
      const target = hash === "#top" ? 0 : qs(hash);
      if (target === null) return;
      e.preventDefault();
      closeMenu();
      gsap.to(window, {
        scrollTo: { y: target, autoKill: false },
        duration: env.reducedMotion ? 0 : 1.8,
        ease: "power3.inOut",
      });
      if (hash !== "#top") history.replaceState(null, "", hash);
    });
  });

  // Mobile menu
  const menuButton = qs<HTMLButtonElement>("#menuBtn");
  const menu = qs("#mmenu");
  function closeMenu() {
    if (!menu || !menuButton) return;
    menu.classList.remove("is-open");
    menu.setAttribute("aria-hidden", "true");
    qsa("a", menu).forEach((a) => a.setAttribute("tabindex", "-1"));
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.textContent = "Menu";
  }
  if (menuButton && menu) {
    life.on(menuButton, "click", () => {
      const open = !menu.classList.contains("is-open");
      menu.classList.toggle("is-open", open);
      menu.setAttribute("aria-hidden", String(!open));
      qsa("a", menu).forEach((a) => a.setAttribute("tabindex", open ? "0" : "-1"));
      menuButton.setAttribute("aria-expanded", String(open));
      menuButton.textContent = open ? "Close" : "Menu";
      if (open) {
        gsap.from(qsa("a", menu), {
          yPercent: 60,
          opacity: 0,
          stagger: 0.05,
          duration: 0.9,
          ease: "expo.out",
          delay: 0.15,
        });
      }
    });
    life.on<KeyboardEvent>(window, "keydown", (e) => e.key === "Escape" && closeMenu());
  }

  // Hide the header when scrolling down, show it when scrolling up.
  const nav = qs("#nav");
  let lastY = 0;
  ScrollTrigger.create({
    start: 0,
    end: "max",
    onUpdate: (self) => {
      const y = self.scroll();
      if (y > 300 && y > lastY + 4) nav?.classList.add("is-hidden");
      else if (y < lastY - 4 || y < 300) nav?.classList.remove("is-hidden");
      lastY = y;
    },
  });

  // Active states follow the current scene.
  const hudLinks = qsa("[data-hud]");
  const navLinks = qsa("[data-nav]");
  const update = (scene: string) => {
    hudLinks.forEach((a) =>
      a.classList.toggle("is-active", a.dataset.hud === (scene === "faq" ? "pricing" : scene)),
    );
    navLinks.forEach((a) => a.classList.toggle("is-active", a.dataset.nav === NAV_FOR_SCENE[scene]));
  };
  rt.onSceneChange.add(update);
  life.add(() => rt.onSceneChange.delete(update));
  update(rt.currentScene);
}
