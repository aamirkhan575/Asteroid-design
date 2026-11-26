import { gsap } from "gsap";
import type { Runtime } from "../core/runtime";
import { qs, qsa } from "../core/dom";
import { clamp, lerp } from "../core/math";

/** Hovering a service tints the asteroid and shows a floating preview card that follows the cursor. */
export function initServices(rt: Runtime): void {
  const preview = qs("#svcPreview");
  const background = preview ? qs(".pv", preview) : null;
  const label = preview ? qs(".pv-label", preview) : null;
  const pos = { x: 0, y: 0 };

  qsa(".svc").forEach((row) => {
    rt.life.on(row, "pointerenter", () => {
      gsap.to(rt.scene, { hue: Number(row.dataset.hue), duration: 1, ease: "power2.out", overwrite: "auto" });
      if (!rt.env.finePointer || !preview || !background || !label) return;
      background.style.background = `radial-gradient(120% 90% at 30% 20%, ${row.dataset.c1}, transparent 60%), radial-gradient(90% 90% at 80% 90%, ${row.dataset.c2}, transparent 70%), #05070d`;
      label.textContent = row.dataset.name ?? "";
      preview.classList.add("is-on");
    });
    rt.life.on(row, "pointerleave", () => preview?.classList.remove("is-on"));
  });

  if (!preview || !rt.env.finePointer) return;
  rt.life.tick(() => {
    const { px, py } = rt.mouse;
    if (preview.classList.contains("is-on")) {
      pos.x = lerp(pos.x, px + 30, 0.14);
      pos.y = lerp(pos.y, py - 110, 0.14);
      preview.style.left = `${pos.x}px`;
      preview.style.top = `${pos.y}px`;
      preview.style.rotate = `${clamp((px + 30 - pos.x) * 0.05, -12, 12)}deg`;
    } else {
      pos.x = px + 30;
      pos.y = py - 110;
    }
  });
}
