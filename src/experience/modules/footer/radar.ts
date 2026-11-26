import type { Runtime } from "../../core/runtime";
import { cssVar, qs } from "../../core/dom";
import { clamp } from "../../core/math";
import { site } from "@/config/site";
import { markets } from "@/content/markets";
import { distanceAndBearing } from "@/lib/geo";

const RANGE_KM = 1600;
/** Label offsets (px) so nearby cities do not overlap. */
const LABEL_DY: Record<string, number> = {
  Sharjah: -9,
  Dubai: 6,
  Doha: 12,
  Manama: -10,
  Riyadh: -10,
  Jeddah: 12,
  "Kuwait City": -10,
};

/** Radar sweep of GCC cities at their real distance and bearing from the Abu Dhabi studio. */
export function initRadar(rt: Runtime): void {
  const canvas = qs<HTMLCanvasElement>("#radar");
  const ping = qs("#radarPing");
  const ctx = canvas?.getContext("2d");
  if (!canvas || !ctx) return;

  const cities = markets.map((m) => ({ name: m.name, ...distanceAndBearing(site.geo, m), hit: 0 }));
  let size = 0;
  let visible = false;
  const resize = () => {
    const r = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    size = Math.min(r.width, r.height || r.width);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  rt.life.on(window, "resize", resize);
  const observer = new IntersectionObserver((entries) => (visible = entries[0].isIntersecting));
  observer.observe(canvas);
  rt.life.observe(observer);
  const mono = cssVar("--font-geist-mono") || "monospace";

  rt.life.tick((t) => {
    if (!visible || !size) return;
    const c = size / 2;
    const R = size / 2 - 14;
    const sweep = (t * 0.9) % (Math.PI * 2);
    const rOf = (km: number) => Math.sqrt(km / RANGE_KM) * R;
    ctx.clearRect(0, 0, size, size);
    ctx.save();
    ctx.translate(c, c);
    ctx.font = `500 9px ${mono}`;
    ctx.textBaseline = "middle";

    [100, 400, 900, 1600].forEach((km) => {
      ctx.beginPath();
      ctx.arc(0, 0, rOf(km), 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(127,230,255,.14)";
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.fillStyle = "rgba(142,154,176,.6)";
      ctx.textAlign = "center";
      ctx.fillText(`${km.toLocaleString("en-US")} km`, 0, rOf(km) - 7);
    });
    ctx.strokeStyle = "rgba(127,230,255,.1)";
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.sin(a) * R, -Math.cos(a) * R);
      ctx.stroke();
    }
    ctx.fillStyle = "rgba(142,154,176,.75)";
    ctx.fillText("N", 0, -R - 7);

    for (let i = 0; i < 36; i++) {
      const a0 = sweep - i * 0.022 - Math.PI / 2;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, R, a0 - 0.023, a0);
      ctx.closePath();
      ctx.fillStyle = `rgba(127,230,255,${0.22 * (1 - i / 36) ** 2})`;
      ctx.fill();
    }
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(sweep - Math.PI / 2) * R, Math.sin(sweep - Math.PI / 2) * R);
    ctx.strokeStyle = "rgba(190,245,255,.9)";
    ctx.lineWidth = 1.2;
    ctx.stroke();

    let latest: string | null = null;
    cities.forEach((city) => {
      const bearing = (city.bearing + Math.PI * 2) % (Math.PI * 2);
      const diff = (sweep - bearing + Math.PI * 2) % (Math.PI * 2);
      if (diff < 0.06) {
        if (city.hit < 0.5) latest = city.name;
        city.hit = 1;
      } else city.hit *= 0.985;
      const r = rOf(city.km);
      const x = Math.sin(bearing) * r;
      const y = -Math.cos(bearing) * r;
      ctx.beginPath();
      ctx.arc(x, y, 2.5 + city.hit * 2, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(234,242,255,${0.25 + city.hit * 0.75})`;
      ctx.shadowBlur = 12 * city.hit;
      ctx.shadowColor = "#7fe6ff";
      ctx.fill();
      ctx.shadowBlur = 0;
      if (city.hit > 0.05) {
        ctx.beginPath();
        ctx.arc(x, y, 4 + (1 - city.hit) * 16, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(127,230,255,${city.hit * 0.6})`;
        ctx.stroke();
      }
      ctx.fillStyle = `rgba(234,242,255,${0.35 + city.hit * 0.6})`;
      const label =
        city.km > 300 ? `${city.name} ${Math.round(city.km).toLocaleString("en-US")} km` : city.name;
      const width = ctx.measureText(label).width;
      const dy = LABEL_DY[city.name] ?? 0;
      const beside = city.name === "Sharjah" || city.name === "Dubai" || !dy;
      const lx = clamp(beside ? (x > 0 ? x + 8 : x - 8 - width) : x - width / 2, -c + 2, c - 2 - width);
      ctx.textAlign = "left";
      ctx.fillText(label, lx, y + dy);
    });

    const pulse = (t * 0.8) % 1;
    ctx.beginPath();
    ctx.arc(0, 0, 4 + pulse * 18, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(255,106,61,${1 - pulse})`;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, 4, 0, Math.PI * 2);
    ctx.fillStyle = "#ff6a3d";
    ctx.shadowBlur = 14;
    ctx.shadowColor = "#ff6a3d";
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.restore();
    if (latest && ping) ping.textContent = `Contact · ${latest}`;
  });
}
