import type { Runtime } from "../core/runtime";
import { qs } from "../core/dom";
import { clamp } from "../core/math";

/** "Distance to impact" and velocity readouts, driven by scroll progress. */
export function initHud(rt: Runtime): void {
  const distance = qs("#hudDist");
  const velocity = qs("#hudVel");
  if (!distance || !velocity) return;
  rt.life.tick(() => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const p = max > 0 ? clamp(window.scrollY / max, 0, 1) : 0;
    distance.textContent =
      p > 0.995 ? "Impact" : `${Math.round(384400 * Math.pow(1 - p, 2.2)).toLocaleString("en-US")} km`;
    velocity.textContent = `${(11.2 + p * 58.6 + Math.abs(rt.scroll.velocity) * 4).toFixed(1)} km/s`;
  });
}
