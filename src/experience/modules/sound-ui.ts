import type { Runtime } from "../core/runtime";
import { qs, qsa } from "../core/dom";

/** Sound toggle in the header, the hero hint, and the live level bars. */
export function initSoundUi(rt: Runtime): void {
  const button = qs<HTMLButtonElement>("#soundBtn");
  const hint = qs<HTMLButtonElement>("#soundHint");
  const label = button ? qs(".sound-label", button) : null;
  const bars = button ? qsa(".bars i", button) : [];

  if (button) rt.life.on(button, "click", () => void rt.sound.toggle());
  if (hint) rt.life.on(hint, "click", () => void rt.sound.set(true));

  const unsubscribe = rt.sound.onChange((on) => {
    button?.setAttribute("aria-pressed", String(on));
    if (label) label.textContent = on ? "Sound on" : "Sound off";
    hint?.classList.add("is-gone");
  });
  rt.life.add(unsubscribe);

  rt.life.tick((time) => {
    const levels = rt.sound.levels(bars.length);
    bars.forEach((bar, i) => {
      const v = levels ? 0.18 + levels[i] * 0.95 : 0.18 + Math.max(0, Math.sin(time * 2 + i)) * 0.06;
      bar.style.transform = `scaleY(${v})`;
    });
    rt.sound.update(rt.scroll.velocity, rt.scene.heat);
  });
}
