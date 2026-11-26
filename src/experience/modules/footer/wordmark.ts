import type { Runtime } from "../../core/runtime";
import { cssVar, qs } from "../../core/dom";
import { clamp } from "../../core/math";

type Particle = { hx: number; hy: number; x: number; y: number; vx: number; vy: number; r: number };

/** ASTEROID wordmark made of particles that scatter around the cursor and spring back. */
export function initWordmark(rt: Runtime): void {
  const canvas = qs<HTMLCanvasElement>("#wmCanvas");
  const ctx = canvas?.getContext("2d");
  if (!canvas || !ctx) return;

  let particles: Particle[] = [];
  let w = 0;
  let h = 0;
  let gap = 4;
  let visible = false;
  let gradient: CanvasGradient | null = null;
  let glitch = { y: 0, h: 0, offset: 0, until: 0 };
  const pointer = { x: -9999, y: -9999 };

  const build = () => {
    const parent = canvas.parentElement;
    if (!parent) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = parent.clientWidth;
    h = Math.round(w * 0.2);
    canvas.style.height = `${h}px`;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const off = document.createElement("canvas");
    off.width = w;
    off.height = h;
    const o = off.getContext("2d");
    if (!o) return;
    const family = `${cssVar("--font-syne") || "Syne"}, "Helvetica Neue", Arial, sans-serif`;
    let fontSize = h * 1.05;
    o.font = `800 ${fontSize}px ${family}`;
    fontSize *= (w * 0.995) / o.measureText("ASTEROID").width;
    o.font = `800 ${fontSize}px ${family}`;
    o.textBaseline = "middle";
    o.textAlign = "center";
    o.fillStyle = "#fff";
    o.fillText("ASTEROID", w / 2, h * 0.54);
    const data = o.getImageData(0, 0, w, h).data;

    gap = Math.max(3, Math.round(w / 330));
    const previous = particles;
    particles = [];
    for (let y = 0; y < h; y += gap) {
      for (let x = 0; x < w; x += gap) {
        if (data[(y * w + x) * 4 + 3] <= 140) continue;
        const prev = previous[particles.length];
        particles.push({
          hx: x,
          hy: y,
          x: prev ? prev.x : x + (Math.random() - 0.5) * w * 0.6,
          y: prev ? prev.y : y + (Math.random() - 0.5) * h * 3,
          vx: 0,
          vy: 0,
          r: Math.random(),
        });
      }
    }
    gradient = ctx.createLinearGradient(0, 0, w, 0);
    gradient.addColorStop(0, "#eaf2ff");
    gradient.addColorStop(0.55, "#7fe6ff");
    gradient.addColorStop(1, "#ff6a3d");
  };

  build();
  document.fonts?.ready.then(() => !rt.life.disposed && build());
  rt.life.on(window, "resize", build);
  const observer = new IntersectionObserver((entries) => (visible = entries[0].isIntersecting), {
    rootMargin: "80px",
  });
  observer.observe(canvas);
  rt.life.observe(observer);

  const move = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    pointer.x = e.clientX - r.left;
    pointer.y = e.clientY - r.top;
  };
  rt.life.on(canvas, "pointermove", move);
  rt.life.on(canvas, "pointerleave", () => {
    pointer.x = pointer.y = -9999;
  });
  rt.life.on<PointerEvent>(canvas, "pointerdown", (e) => {
    move(e);
    particles.forEach((p) => {
      const dx = p.x - pointer.x;
      const dy = p.y - pointer.y;
      const d = Math.hypot(dx, dy) + 1;
      const force = Math.max(0, 1 - d / (w * 0.35)) * 28;
      p.vx += (dx / d) * force;
      p.vy += (dy / d) * force;
    });
    rt.sound.thump();
  });

  rt.life.tick((t, dt) => {
    if (!visible || !w || !gradient) return;
    const radius = Math.max(60, w * 0.085);
    const radius2 = radius * radius;
    const size = gap * 0.62;
    // Physics steps scale with frame time so the wordmark settles at the same speed on slow devices.
    const steps = clamp(Math.round(dt * 60), 1, 6);
    if (t > glitch.until && Math.random() < 0.012) {
      glitch = {
        y: Math.random() * h,
        h: 6 + Math.random() * h * 0.2,
        offset: (Math.random() - 0.5) * 40,
        until: t + 0.12,
      };
    }
    const glitching = t < glitch.until;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = gradient;
    for (const p of particles) {
      const dx = p.x - pointer.x;
      const dy = p.y - pointer.y;
      const d2 = dx * dx + dy * dy;
      if (d2 < radius2) {
        const d = Math.sqrt(d2) + 0.01;
        const force = (1 - d / radius) * 2.4;
        p.vx += (dx / d) * force + (Math.random() - 0.5);
        p.vy += (dy / d) * force + (Math.random() - 0.5);
      }
      for (let k = 0; k < steps; k++) {
        p.vx = (p.vx + (p.hx - p.x) * 0.045) * 0.84;
        p.vy = (p.vy + (p.hy - p.y) * 0.045) * 0.84;
        p.x += p.vx;
        p.y += p.vy;
      }
      const x = glitching && p.hy > glitch.y && p.hy < glitch.y + glitch.h ? p.x + glitch.offset : p.x;
      const s = size * (1 + Math.min(Math.abs(p.vx) + Math.abs(p.vy), 6) * 0.12);
      ctx.globalAlpha = 0.55 + p.r * 0.45;
      ctx.fillRect(x - s / 2, p.y - s / 2, s, s);
    }
    ctx.globalAlpha = 1;
    if (glitching) {
      ctx.fillStyle = "rgba(127,230,255,.12)";
      ctx.fillRect(0, glitch.y, w, glitch.h);
    }
  });
}
