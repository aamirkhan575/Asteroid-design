import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { Lifecycle } from "./core/lifecycle";
import { readEnv } from "./core/env";
import { qs, qsa } from "./core/dom";
import { clamp, lerp } from "./core/math";
import type { Runtime } from "./core/runtime";
import { SoundEngine } from "./audio/sound-engine";
import { presetFor } from "./webgl/presets";
import { initPointer } from "./modules/pointer";
import { initMagnetic } from "./modules/magnetic";
import { initSoundUi } from "./modules/sound-ui";
import { initNavigation } from "./modules/navigation";
import { initScenes } from "./modules/scenes";
import { initReveals } from "./modules/reveals";
import { initMarquee } from "./modules/marquee";
import { initServices } from "./modules/services";
import { initPricing } from "./modules/pricing";
import { initBrief } from "./modules/brief";
import { initFaq } from "./modules/faq";
import { initClock } from "./modules/clock";
import { initLabArt } from "./modules/lab-art";
import { initHud } from "./modules/hud";
import { initIntro } from "./modules/intro";
import { initAnalytics } from "./modules/analytics";
import { initWhatsAppFloat } from "./modules/whatsapp-float";
import { initTerminal } from "./modules/footer/terminal";
import { initRadar } from "./modules/footer/radar";
import { initWordmark } from "./modules/footer/wordmark";
import { initTelemetry } from "./modules/footer/telemetry";

/**
 * Starts the interactive layer on top of the server-rendered page and returns a dispose function.
 * Every module receives the shared Runtime and registers its own cleanup on runtime.life.
 * Modules are null-safe: if their markup is not on the current page, they do nothing.
 */
export function boot(): () => void {
  gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);
  const life = new Lifecycle();
  const env = readEnv();
  const firstScene = qsa("[data-scene]")[0]?.dataset.scene ?? "hero";

  const rt: Runtime = {
    life,
    env,
    sound: new SoundEngine(),
    mouse: { x: 0, y: 0, sx: 0, sy: 0, px: window.innerWidth / 2, py: window.innerHeight / 2 },
    scroll: { velocity: 0 },
    scene: presetFor(firstScene, env.isMobile()),
    gl: null,
    currentScene: firstScene,
    setScene: () => undefined,
    onSceneChange: new Set(),
  };

  // Input first: scroll velocity is shared by many modules.
  let lastScroll = window.scrollY;
  life.tick((_, dt) => {
    const y = window.scrollY;
    const raw = (y - lastScroll) / Math.max(dt, 1 / 240) / window.innerHeight;
    lastScroll = y;
    rt.scroll.velocity = lerp(rt.scroll.velocity, clamp(raw, -4, 4), 0.12);
  });

  const context = gsap.context(() => {
    initPointer(rt);
    initMagnetic(rt);
    initSoundUi(rt);
    initScenes(rt);
    initNavigation(rt);
    initReveals(rt);
    initMarquee(rt);
    initServices(rt);
    initBrief(rt);
    initPricing(rt);
    initFaq(rt);
    initClock(rt);
    initLabArt(rt);
    initHud(rt);
    initTerminal(rt);
    initRadar(rt);
    initWordmark(rt);
    initTelemetry(rt);
    initWhatsAppFloat(rt);
    initAnalytics(rt);
    initIntro(rt);
  });

  // WebGL is code-split and loaded after the page is interactive, so it never blocks first paint.
  const canvas = qs<HTMLCanvasElement>("#gl");
  if (canvas) {
    import("./webgl/scene")
      .then(({ createScene }) => {
        if (life.disposed) return;
        const gl = createScene(rt, canvas);
        rt.gl = gl;
        life.tick((_, dt) => gl.render(dt));
        life.add(() => gl.dispose());
      })
      .catch((error) => {
        console.warn("[experience] WebGL unavailable", error);
        document.documentElement.classList.add("no-gl");
      });
  }

  let resizeTimer = 0;
  life.on(window, "resize", () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      rt.gl?.resize();
      ScrollTrigger.refresh();
    }, 120);
  });

  return () => {
    context.revert();
    life.dispose();
    rt.sound.dispose();
    rt.gl = null;
  };
}
