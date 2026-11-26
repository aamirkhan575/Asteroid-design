import type { Runtime } from "../core/runtime";
import { qs } from "../core/dom";
import { lerp } from "../core/math";

const INTERACTIVE = "a, button, input, label, textarea, summary";

/** Tracks the pointer, draws the custom cursor, and lets visitors touch / click the asteroid. */
export function initPointer(rt: Runtime): void {
  const { life, env, mouse } = rt;
  const cursor = qs(".cursor");
  const dot = qs(".c-dot");
  const ring = qs(".c-ring");
  const label = qs(".c-label");
  const ringPos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
  if (env.finePointer) document.documentElement.classList.add("has-cursor");
  life.add(() => document.documentElement.classList.remove("has-cursor"));

  life.on<PointerEvent>(
    window,
    "pointermove",
    (e) => {
      mouse.px = e.clientX;
      mouse.py = e.clientY;
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.y = -((e.clientY / window.innerHeight) * 2 - 1);
      if (!env.finePointer || !cursor || !label) return;
      const el = e.target instanceof Element ? e.target : null;
      const labelled = el?.closest<HTMLElement>("[data-cursor]");
      const link = el?.closest(INTERACTIVE);
      const overRock = !link && !labelled && rt.gl ? rt.gl.probe() : false;
      if (labelled) {
        cursor.className = "cursor is-label";
        label.textContent = labelled.dataset.cursor ?? "";
      } else if (link) cursor.className = "cursor is-link";
      else if (overRock) {
        cursor.className = "cursor is-label";
        label.textContent = "Impact";
      } else cursor.className = "cursor";
    },
    { passive: true },
  );

  life.on<PointerEvent>(window, "pointerdown", (e) => {
    if (e.target instanceof Element && e.target.closest(INTERACTIVE)) return;
    if (rt.gl?.probe()) rt.gl.impact();
  });

  let lastTick = 0;
  life.on(document, "pointerover", (e) => {
    const el = e.target instanceof Element ? e.target.closest("a, button, summary, .chip, .svc") : null;
    if (el && performance.now() - lastTick > 60) {
      lastTick = performance.now();
      rt.sound.tick();
    }
  });

  life.tick(() => {
    mouse.sx = lerp(mouse.sx, mouse.x, 0.06);
    mouse.sy = lerp(mouse.sy, mouse.y, 0.06);
    if (!env.finePointer || !dot || !ring) return;
    ringPos.x = lerp(ringPos.x, mouse.px, 0.18);
    ringPos.y = lerp(ringPos.y, mouse.py, 0.18);
    dot.style.transform = `translate(${mouse.px}px,${mouse.py}px) translate(-50%,-50%)`;
    ring.style.transform = `translate(${ringPos.x}px,${ringPos.y}px) translate(-50%,-50%)`;
  });
}
