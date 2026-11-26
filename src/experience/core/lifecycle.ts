import { gsap } from "gsap";

export type Cleanup = () => void;
export type FrameCallback = (time: number, dt: number) => void;

/**
 * Collects every listener, timer, observer and frame callback a module creates,
 * so the whole experience can be torn down cleanly (React Strict Mode, hot reload, unmount).
 */
export class Lifecycle {
  private readonly cleanups: Cleanup[] = [];
  private readonly controller = new AbortController();

  get signal(): AbortSignal {
    return this.controller.signal;
  }

  get disposed(): boolean {
    return this.controller.signal.aborted;
  }

  /** addEventListener that is removed automatically on dispose. */
  on<E extends Event = Event>(
    target: EventTarget,
    type: string,
    handler: (event: E) => void,
    options: AddEventListenerOptions = {},
  ): void {
    target.addEventListener(type, handler as EventListener, { ...options, signal: this.signal });
  }

  interval(fn: () => void, ms: number): void {
    const id = window.setInterval(fn, ms);
    this.add(() => window.clearInterval(id));
  }

  timeout(fn: () => void, ms: number): void {
    const id = window.setTimeout(fn, ms);
    this.add(() => window.clearTimeout(id));
  }

  /** Runs every frame on the shared GSAP ticker. dt is in seconds and clamped to avoid jumps. */
  tick(fn: FrameCallback): void {
    const callback = (time: number, deltaMs: number) => fn(time, Math.min(deltaMs / 1000, 0.05));
    gsap.ticker.add(callback);
    this.add(() => gsap.ticker.remove(callback));
  }

  observe(observer: IntersectionObserver | ResizeObserver): void {
    this.add(() => observer.disconnect());
  }

  add(cleanup: Cleanup): void {
    this.cleanups.push(cleanup);
  }

  dispose(): void {
    this.controller.abort();
    for (const cleanup of this.cleanups.splice(0).reverse()) {
      try {
        cleanup();
      } catch (error) {
        console.warn("[experience] cleanup failed", error);
      }
    }
  }
}
