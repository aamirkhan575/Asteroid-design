import type { Runtime } from "../../core/runtime";
import { qs } from "../../core/dom";
import { lerp } from "../../core/math";
import { abuDhabiTime } from "../clock";

/** Session timer, frame rate, Abu Dhabi time and scroll distance in the footer. */
export function initTelemetry(rt: Runtime): void {
  const fps = qs("#ftFps");
  const session = qs("#ftSession");
  const clock = qs("#ftClock");
  const travel = qs("#ftTravel");
  if (!fps || !session || !clock || !travel) return;
  const start = performance.now();
  let smoothedFps = 60;
  let travelled = 0;
  let lastY = window.scrollY;

  rt.life.interval(() => {
    const s = Math.floor((performance.now() - start) / 1000);
    session.textContent = [Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60]
      .map((n) => String(n).padStart(2, "0"))
      .join(":");
    fps.textContent = String(Math.round(smoothedFps));
    clock.textContent = abuDhabiTime.format(new Date());
    travel.textContent = `${Math.round(travelled).toLocaleString("en-US")} px`;
  }, 500);

  rt.life.tick((_, dt) => {
    if (dt > 0) smoothedFps = lerp(smoothedFps, 1 / dt, 0.05);
    travelled += Math.abs(window.scrollY - lastY);
    lastY = window.scrollY;
  });
}
