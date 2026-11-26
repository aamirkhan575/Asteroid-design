import type { Runtime } from "../core/runtime";
import { cssVar, qsa } from "../core/dom";

type Art = {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  kind: string;
  visible: boolean;
  w: number;
  h: number;
};

/** Generative 2D artwork for the Lab cards. Each canvas only animates while it is on screen. */
export function initLabArt(rt: Runtime): void {
  const arts: Art[] = qsa<HTMLCanvasElement>("[data-art]").flatMap((canvas) => {
    const ctx = canvas.getContext("2d");
    return ctx ? [{ canvas, ctx, kind: canvas.dataset.art ?? "", visible: false, w: 0, h: 0 }] : [];
  });
  if (!arts.length) return;

  const size = (art: Art) => {
    const r = art.canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    art.w = r.width;
    art.h = r.height;
    art.canvas.width = r.width * dpr;
    art.canvas.height = r.height * dpr;
    art.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  arts.forEach(size);
  rt.life.on(window, "resize", () => arts.forEach(size));

  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        const art = arts.find((a) => a.canvas === entry.target);
        if (art) art.visible = entry.isIntersecting;
      }),
    { rootMargin: "100px" },
  );
  arts.forEach((a) => observer.observe(a.canvas));
  rt.life.observe(observer);

  const fonts: Fonts = {
    mono: cssVar("--font-geist-mono") || "monospace",
    display: cssVar("--font-syne") || "sans-serif",
    arabic: cssVar("--font-plex-arabic") || "sans-serif",
  };
  rt.life.tick((t) => arts.forEach((art) => art.visible && art.w && draw(art, t, fonts)));
}

type Fonts = { mono: string; display: string; arabic: string };
type Painter = (ctx: CanvasRenderingContext2D, w: number, h: number, t: number, f: Fonts) => void;

/** Stable pseudo-random number in [0, 1) for index i. */
const hash = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

function draw({ ctx, w, h, kind }: Art, t: number, fonts: Fonts): void {
  ctx.clearRect(0, 0, w, h);
  (PAINTERS[kind] ?? PAINTERS.chain)(ctx, w, h, t, fonts);
}

const PAINTERS: Record<string, Painter> = {
  /** Velare Tide: airflow streamlines bending over a grand tourer silhouette, with a light blade. */
  velare(ctx, w, h, t, f) {
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, "#04060b");
    bg.addColorStop(1, "#0d1422");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);
    const ground = h * 0.66;
    const cx = w * 0.52;
    const bodyW = w * 0.42;
    const roof = (x: number) => Math.exp(-(((x - cx) / bodyW) ** 2) * 2.2);
    ctx.lineWidth = 1;
    ctx.setLineDash([w * 0.08, w * 0.05]);
    for (let i = 0; i < 26; i++) {
      const y0 = h * 0.2 + i * h * 0.018;
      const pull = Math.max(0, 1 - Math.abs(y0 - ground * 0.86) / (h * 0.42));
      ctx.beginPath();
      for (let x = -10; x <= w + 10; x += 6) {
        const y = y0 - roof(x) * h * 0.2 * pull + Math.sin(x * 0.02 + i) * 1.5;
        if (x < -5) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.lineDashOffset = -t * (90 + i * 4);
      ctx.strokeStyle = `rgba(${170 + i * 3},${225},255,${0.08 + pull * 0.4})`;
      ctx.stroke();
    }
    ctx.setLineDash([]);
    // body
    ctx.beginPath();
    ctx.moveTo(cx - bodyW * 1.15, ground);
    for (let x = cx - bodyW * 1.15; x <= cx + bodyW * 1.15; x += 4) {
      ctx.lineTo(x, ground - roof(x) * h * 0.17 - h * 0.035 * Math.exp(-(((x - cx) / bodyW) ** 2) * 0.5));
    }
    ctx.lineTo(cx + bodyW * 1.15, ground);
    ctx.closePath();
    const body = ctx.createLinearGradient(0, ground - h * 0.2, 0, ground);
    body.addColorStop(0, "#2a3242");
    body.addColorStop(1, "#07090e");
    ctx.fillStyle = body;
    ctx.fill();
    // wheels
    [cx - bodyW * 0.62, cx + bodyW * 0.62].forEach((wx) => {
      ctx.beginPath();
      ctx.arc(wx, ground - h * 0.012, h * 0.034, 0, Math.PI * 2);
      ctx.fillStyle = "#020305";
      ctx.fill();
      ctx.strokeStyle = "rgba(234,242,255,.25)";
      ctx.stroke();
    });
    // light blade
    const pulse = 0.6 + 0.4 * Math.sin(t * 2);
    const blade = ctx.createLinearGradient(cx - bodyW * 1.1, 0, cx + bodyW * 1.1, 0);
    blade.addColorStop(0, "rgba(127,230,255,0)");
    blade.addColorStop(0.5, `rgba(220,248,255,${pulse})`);
    blade.addColorStop(1, "rgba(127,230,255,0)");
    ctx.fillStyle = blade;
    ctx.shadowBlur = 16;
    ctx.shadowColor = "#7fe6ff";
    ctx.fillRect(cx - bodyW * 1.1, ground - h * 0.065, bodyW * 2.2, 2);
    ctx.shadowBlur = 0;
    // reflection
    ctx.fillStyle = "rgba(127,230,255,.05)";
    ctx.fillRect(0, ground + h * 0.05, w, 1);
    ctx.fillStyle = "rgba(234,242,255,.6)";
    ctx.font = `500 11px ${f.mono}`;
    ctx.fillText("CONCEPT 050 · Cd 0.19", 18, h - 26);
  },

  /** TOKEN2049 Dubai: a drifting node network over desert dunes under a moon. */
  token(ctx, w, h, t, f) {
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, "#000000");
    bg.addColorStop(0.7, "#120a04");
    bg.addColorStop(1, "#2a1606");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);
    ctx.beginPath();
    ctx.arc(w * 0.72, h * 0.24, w * 0.08, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255,230,190,.9)";
    ctx.shadowBlur = 40;
    ctx.shadowColor = "#ffcf7a";
    ctx.fill();
    ctx.shadowBlur = 0;
    const nodes = Array.from({ length: 42 }, (_, i) => ({
      x: (hash(i) * 1.2 - 0.1) * w + Math.sin(t * 0.3 + i) * 10,
      y: hash(i + 99) * h * 0.62 + Math.cos(t * 0.25 + i * 1.7) * 8,
    }));
    const max = w * 0.2;
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const d = Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y);
        if (d > max) continue;
        ctx.beginPath();
        ctx.moveTo(nodes[i].x, nodes[i].y);
        ctx.lineTo(nodes[j].x, nodes[j].y);
        ctx.strokeStyle = `rgba(242,196,109,${(1 - d / max) * 0.35})`;
        ctx.stroke();
      }
    }
    nodes.forEach((n, i) => {
      const on = 0.5 + 0.5 * Math.sin(t * 2 + i * 1.3);
      ctx.beginPath();
      ctx.arc(n.x, n.y, 1.6 + on * 1.4, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,214,140,${0.4 + on * 0.6})`;
      ctx.fill();
    });
    for (let k = 0; k < 3; k++) {
      ctx.beginPath();
      ctx.moveTo(0, h);
      const base = h * (0.72 + k * 0.09);
      for (let x = 0; x <= w; x += 5)
        ctx.lineTo(x, base + Math.sin(x * (0.008 + k * 0.003) + k * 2 + t * 0.15) * (18 - k * 4));
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fillStyle = ["#1c1006", "#120a04", "#070402"][k];
      ctx.fill();
    }
    ctx.fillStyle = "rgba(255,214,140,.85)";
    ctx.font = `500 11px ${f.mono}`;
    ctx.fillText("DUBAI · 21–22.04.2027", 18, h - 26);
  },

  /** Fasset UAE: a light, calm investing chart with a gold coin. */
  fasset(ctx, w, h, t, f) {
    ctx.fillStyle = "#eeebe2";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "rgba(13,59,46,.08)";
    for (let y = h * 0.3; y < h * 0.86; y += h * 0.08) {
      ctx.beginPath();
      ctx.moveTo(18, y);
      ctx.lineTo(w - 18, y);
      ctx.stroke();
    }
    const points: [number, number][] = [];
    for (let x = 18; x <= w - 18; x += 4) {
      const p = (x - 18) / (w - 36);
      const y =
        h * 0.8 - p * h * 0.42 + Math.sin(x * 0.05 + t * 1.2) * 6 + Math.sin(x * 0.013 - t * 0.6) * 12;
      points.push([x, y]);
    }
    ctx.beginPath();
    points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.lineTo(w - 18, h * 0.86);
    ctx.lineTo(18, h * 0.86);
    ctx.closePath();
    const area = ctx.createLinearGradient(0, h * 0.35, 0, h * 0.86);
    area.addColorStop(0, "rgba(19,120,84,.25)");
    area.addColorStop(1, "rgba(19,120,84,0)");
    ctx.fillStyle = area;
    ctx.fill();
    ctx.beginPath();
    points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.strokeStyle = "#0d3b2e";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.lineWidth = 1;
    const [lx, ly] = points[points.length - 1];
    ctx.beginPath();
    ctx.arc(lx, ly, 4 + Math.sin(t * 3), 0, Math.PI * 2);
    ctx.fillStyle = "#0d3b2e";
    ctx.fill();
    // gold coin
    const cx = w * 0.74;
    const cy = h * 0.23;
    const r = w * 0.1;
    const squash = Math.abs(Math.cos(t * 0.8));
    const coin = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
    coin.addColorStop(0, "#f7dc8a");
    coin.addColorStop(0.5, "#c9962e");
    coin.addColorStop(1, "#f2cf6e");
    ctx.beginPath();
    ctx.ellipse(cx, cy, Math.max(r * squash, 2), r, 0, 0, Math.PI * 2);
    ctx.fillStyle = coin;
    ctx.fill();
    if (squash > 0.4) {
      ctx.fillStyle = "rgba(90,60,10,.75)";
      ctx.font = `700 ${Math.round(r * 0.7 * squash)}px ${f.display}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("Au", cx, cy + 1);
      ctx.textAlign = "left";
      ctx.textBaseline = "alphabetic";
    }
    ctx.fillStyle = "#0d3b2e";
    ctx.font = `500 11px ${f.mono}`;
    ctx.fillText("BTC · GOLD · 100+ ASSETS", 18, h - 26);
  },

  /** INFINIA Chain: a post-quantum lattice with a wave of verification pulsing outward. */
  chain(ctx, w, h, t, f) {
    ctx.fillStyle = "#020306";
    ctx.fillRect(0, 0, w, h);
    const cx = w / 2;
    const cy = h * 0.47;
    const step = w / 11;
    for (let row = -8; row <= 8; row++) {
      for (let col = -7; col <= 7; col++) {
        const x = cx + (col + (row % 2 ? 0.5 : 0)) * step;
        const y = cy + row * step * 0.86;
        if (x < -10 || x > w + 10 || y < -10 || y > h + 10) continue;
        const d = Math.hypot(x - cx, y - cy);
        const wave = Math.max(0, Math.sin(d * 0.045 - t * 2.2));
        const s = 2 + wave * 3.5;
        ctx.fillStyle = `rgba(${120 + wave * 120},${220 + wave * 30},255,${0.12 + wave * 0.75})`;
        ctx.fillRect(x - s / 2, y - s / 2, s, s);
        if (wave > 0.85) {
          ctx.strokeStyle = `rgba(127,230,255,${(wave - 0.85) * 3})`;
          ctx.strokeRect(x - 7, y - 7, 14, 14);
        }
      }
    }
    const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, w * 0.22);
    glow.addColorStop(0, "rgba(127,230,255,.35)");
    glow.addColorStop(1, "rgba(127,230,255,0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#eaf2ff";
    ctx.font = `700 ${Math.round(w * 0.11)}px ${f.display}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("INF", cx, cy);
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
    ctx.fillStyle = "rgba(234,242,255,.7)";
    ctx.font = `500 11px ${f.mono}`;
    ctx.fillText(`BLOCK #${(1048576 + Math.floor(t * 0.5)).toLocaleString("en-US")}`, 18, h - 26);
  },

  /** Arsh Balqees: halo-lit mirror-gold Arabic signage on a dark wall, with a floor reflection. */
  arsh(ctx, w, h, t, f) {
    const wall = ctx.createLinearGradient(0, 0, 0, h);
    wall.addColorStop(0, "#0d0b08");
    wall.addColorStop(0.62, "#17130d");
    wall.addColorStop(0.62, "#070604");
    wall.addColorStop(1, "#020201");
    ctx.fillStyle = wall;
    ctx.fillRect(0, 0, w, h);
    const cx = w / 2;
    const cy = h * 0.42;
    const size = Math.round(w * 0.34);
    ctx.font = `500 ${size}px ${f.arabic}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const halo = 0.7 + 0.3 * Math.sin(t * 1.6);
    ctx.shadowBlur = 50 * halo;
    ctx.shadowColor = "rgba(255,214,150,.95)";
    ctx.fillStyle = "rgba(255,224,170,.25)";
    ctx.fillText("عرش", cx, cy);
    ctx.shadowBlur = 0;
    const gold = ctx.createLinearGradient(cx - size, cy - size / 2, cx + size, cy + size / 2);
    const sweep = (t * 0.25) % 1;
    gold.addColorStop(0, "#8a6324");
    gold.addColorStop(Math.max(0, sweep - 0.08), "#d4a64a");
    gold.addColorStop(sweep, "#fff3cf");
    gold.addColorStop(Math.min(1, sweep + 0.08), "#d4a64a");
    gold.addColorStop(1, "#8a6324");
    ctx.fillStyle = gold;
    ctx.fillText("عرش", cx, cy);
    // reflection
    const floor = h * 0.62;
    ctx.save();
    ctx.translate(0, floor * 2);
    ctx.scale(1, -1);
    ctx.globalAlpha = 0.07;
    ctx.fillText("عرش", cx, cy);
    ctx.restore();
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
    ctx.fillStyle = "rgba(255,224,170,.75)";
    ctx.font = `500 11px ${f.mono}`;
    ctx.fillText("MUSAFFAH · ABU DHABI", 18, h - 26);
  },

  /** INFINIA Wallet: a light wallet screen with balance, passkey pulse and activity. */
  wallet(ctx, w, h, t, f) {
    ctx.fillStyle = "#e9edf3";
    ctx.fillRect(0, 0, w, h);
    const pw = w * 0.58;
    const ph = h * 0.74;
    const px = (w - pw) / 2;
    const py = h * 0.12 + Math.sin(t * 0.8) * 4;
    ctx.shadowBlur = 40;
    ctx.shadowColor = "rgba(20,30,60,.18)";
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.roundRect(px, py, pw, ph, 26);
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.strokeStyle = "rgba(10,14,24,.08)";
    ctx.stroke();
    const ix = px + 20;
    ctx.fillStyle = "#6b7484";
    ctx.font = `500 10px ${f.mono}`;
    ctx.fillText("BALANCE", ix, py + 40);
    ctx.fillStyle = "#0a0e18";
    ctx.font = `700 ${Math.round(pw * 0.13)}px ${f.display}`;
    ctx.fillText("12,480", ix, py + 40 + pw * 0.15);
    const amountWidth = ctx.measureText("12,480").width;
    ctx.font = `500 11px ${f.mono}`;
    ctx.fillStyle = "#6b7484";
    ctx.fillText("INF", ix + amountWidth + 8, py + 40 + pw * 0.15);
    // passkey pulse
    const kx = px + pw / 2;
    const ky = py + ph * 0.5;
    for (let i = 0; i < 3; i++) {
      const p = (t * 0.6 + i / 3) % 1;
      ctx.beginPath();
      ctx.arc(kx, ky, 14 + p * pw * 0.3, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(47,125,255,${(1 - p) * 0.4})`;
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(kx, ky, 14, 0, Math.PI * 2);
    ctx.fillStyle = "#2f7dff";
    ctx.fill();
    ctx.fillStyle = "#fff";
    ctx.font = `600 10px ${f.mono}`;
    ctx.textAlign = "center";
    ctx.fillText("ID", kx, ky + 3.5);
    ctx.textAlign = "left";
    // activity rows
    for (let i = 0; i < 3; i++) {
      const ry = py + ph * 0.7 + i * 26;
      ctx.fillStyle = "#eef1f6";
      ctx.beginPath();
      ctx.roundRect(ix, ry, pw - 40, 18, 9);
      ctx.fill();
      ctx.fillStyle = i === 0 ? "#18a058" : "#6b7484";
      ctx.font = `500 9px ${f.mono}`;
      ctx.fillText(i === 0 ? "+ 250.00 INF" : i === 1 ? "− 40.00 INF" : "+ 1,200.00 INF", ix + 10, ry + 12);
    }
    ctx.fillStyle = "#0a0e18";
    ctx.font = `500 11px ${f.mono}`;
    ctx.fillText("PASSKEY · SELF-CUSTODY", 18, h - 26);
  },
};
