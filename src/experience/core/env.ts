export type Env = {
  /** Mouse or trackpad (enables the custom cursor and hover effects). */
  finePointer: boolean;
  /** User asked the OS for reduced motion. */
  reducedMotion: boolean;
  /** Live check, because the viewport can change. */
  isMobile: () => boolean;
};

export function readEnv(): Env {
  const mobileQuery = window.matchMedia("(max-width: 899px)");
  return {
    finePointer: window.matchMedia("(hover: hover) and (pointer: fine)").matches,
    reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    isMobile: () => mobileQuery.matches,
  };
}
