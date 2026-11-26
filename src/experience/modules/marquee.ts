import type { Runtime } from "../core/runtime";
import { qs } from "../core/dom";
import { clamp } from "../core/math";

/** City marquee: direction follows scroll direction, speed and skew follow scroll speed. */
export function initMarquee(rt: Runtime): void {
  const track = qs("#mqTrack");
  if (!track) return;
  let x = 0;
  let direction = -1;
  rt.life.tick((_, dt) => {
    const v = rt.scroll.velocity;
    if (Math.abs(v) > 0.02) direction = v > 0 ? -1 : 1;
    x += direction * dt * (rt.env.reducedMotion ? 20 : 60 + Math.abs(v) * 500);
    const half = track.scrollWidth / 2;
    if (half) {
      if (x <= -half) x += half;
      if (x > 0) x -= half;
    }
    track.style.transform = `translate3d(${x}px,0,0) skewX(${clamp(-v * 6, -10, 10)}deg)`;
  });
}
