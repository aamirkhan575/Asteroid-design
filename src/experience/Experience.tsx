"use client";

import { useEffect } from "react";

/**
 * Mounts the interactive layer (WebGL, sound, scroll choreography, micro-interactions).
 * All page content is server-rendered; this component only enhances it and renders nothing itself.
 * The experience code is loaded as a separate chunk after hydration.
 */
export function Experience() {
  useEffect(() => {
    let dispose: (() => void) | undefined;
    let cancelled = false;
    import("./boot").then(({ boot }) => {
      if (!cancelled) dispose = boot();
    });
    return () => {
      cancelled = true;
      dispose?.();
    };
  }, []);
  return null;
}
