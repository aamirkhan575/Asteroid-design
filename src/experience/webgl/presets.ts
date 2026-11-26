/**
 * Where the asteroid sits and how it looks in each section.
 * Each <section data-scene="name"> tweens the scene to presetFor(name) when it scrolls into view.
 * Coordinates are world units in front of a camera at z = 7 (x: right, y: up, z: towards the viewer).
 */
export type SceneState = {
  rx: number;
  ry: number;
  rz: number;
  scale: number;
  /** 0 = cold ice, 1 = burning entry (ember cracks, warm nebula). */
  heat: number;
  /** Shifts the iridescent rim colour. */
  hue: number;
  /** Star-field speed and post-processing streaks. */
  warp: number;
  glow: number;
};

const DESKTOP: Record<string, SceneState> = {
  hero: { rx: 1.75, ry: 0.1, rz: 0, scale: 1.15, heat: 0, hue: 0, warp: 0, glow: 1 },
  manifesto: { rx: 2.9, ry: -0.2, rz: -2.6, scale: 1, heat: 0, hue: 0.12, warp: 0.12, glow: 0.7 },
  services: { rx: 3.2, ry: 1.0, rz: -6.5, scale: 0.9, heat: 0, hue: 0.3, warp: 0, glow: 0.9 },
  process: { rx: 0, ry: 1.35, rz: -8, scale: 0.9, heat: 0.12, hue: 0.48, warp: 1, glow: 1.3 },
  lab: { rx: 1.4, ry: -2.6, rz: -16, scale: 0.9, heat: 0.2, hue: 0.62, warp: 0.25, glow: 0.6 },
  pricing: { rx: 0, ry: 2.6, rz: -4.5, scale: 0.8, heat: 0.42, hue: 0.76, warp: 0.08, glow: 1 },
  faq: { rx: -3.0, ry: -0.4, rz: -3, scale: 0.85, heat: 0.62, hue: 0.86, warp: 0, glow: 0.9 },
  contact: { rx: 2.15, ry: 0.9, rz: -1.4, scale: 1.2, heat: 1, hue: 0.95, warp: 0.25, glow: 1.5 },
  // Landing pages
  lp: { rx: 2.3, ry: 0.4, rz: -1.2, scale: 1.05, heat: 0, hue: 0.1, warp: 0, glow: 1 },
  "lp-hot": { rx: 2.3, ry: 0.4, rz: -1.2, scale: 1.05, heat: 0.55, hue: 0.9, warp: 0.1, glow: 1.3 },
  "lp-side": { rx: 3.1, ry: -0.6, rz: -5, scale: 0.9, heat: 0.15, hue: 0.3, warp: 0.1, glow: 0.8 },
};

const MOBILE: Record<string, Partial<SceneState>> = {
  hero: { rx: 0.25, ry: 1.25, rz: -1.5, scale: 0.82 },
  manifesto: { rx: 0.9, ry: 1.9, rz: -5, scale: 0.8 },
  services: { rx: -0.6, ry: 2.2, rz: -5, scale: 0.75 },
  process: { rx: 0, ry: 1.8, rz: -9, scale: 0.8 },
  lab: { rx: 0.7, ry: 2.3, rz: -5, scale: 0.7 },
  pricing: { rx: 0, ry: 2.6, rz: -5.5, scale: 0.7 },
  faq: { rx: -0.6, ry: 2.2, rz: -5, scale: 0.7 },
  contact: { rx: 0.2, ry: 1.7, rz: -3, scale: 0.85 },
  lp: { rx: 0.3, ry: 1.7, rz: -3, scale: 0.75 },
  "lp-hot": { rx: 0.3, ry: 1.7, rz: -3, scale: 0.75 },
  "lp-side": { rx: 0.6, ry: 2.2, rz: -5, scale: 0.7 },
};

export function presetFor(name: string, isMobile: boolean): SceneState {
  const base = DESKTOP[name] ?? DESKTOP.hero;
  return { ...base, ...(isMobile ? MOBILE[name] : undefined) };
}
