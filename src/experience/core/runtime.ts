import type { Lifecycle } from "./lifecycle";
import type { Env } from "./env";
import type { SoundEngine } from "../audio/sound-engine";
import type { SceneState } from "../webgl/presets";

/** Public surface of the WebGL scene once it has loaded. */
export type GlApi = {
  render: (dt: number) => void;
  resize: () => void;
  /** Ray-casts the pointer against the asteroid. Returns true while hovering it. */
  probe: () => boolean;
  /** Shockwave + flash + camera shake. */
  impact: () => void;
  dispose: () => void;
};

/** Shared state passed to every module. Keeps modules decoupled from each other. */
export type Runtime = {
  life: Lifecycle;
  env: Env;
  sound: SoundEngine;
  /** Pointer in pixels (px/py), normalised -1..1 (x/y) and smoothed (sx/sy). */
  mouse: { x: number; y: number; sx: number; sy: number; px: number; py: number };
  /** Smoothed scroll velocity in viewport heights per second. */
  scroll: { velocity: number };
  /** Animated values the WebGL scene reads every frame. */
  scene: SceneState;
  /** Set when the lazily loaded WebGL scene is ready; null on devices without WebGL. */
  gl: GlApi | null;
  currentScene: string;
  setScene: (name: string) => void;
  onSceneChange: Set<(name: string) => void>;
};
