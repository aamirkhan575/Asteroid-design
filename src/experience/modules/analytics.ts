import type { Runtime } from "../core/runtime";

type Gtag = (command: "event", name: string, params?: Record<string, unknown>) => void;

/**
 * Sends a GA4 event for every click on an element with data-track (WhatsApp, call, email, plan buttons).
 * Mark these as conversions in GA4 to measure which pages and keywords bring enquiries.
 */
export function initAnalytics(rt: Runtime): void {
  rt.life.on<MouseEvent>(document, "click", (e) => {
    const el = e.target instanceof Element ? e.target.closest<HTMLElement>("[data-track]") : null;
    const gtag = (window as unknown as { gtag?: Gtag }).gtag;
    if (!el || !gtag) return;
    gtag("event", "generate_lead_click", {
      cta: el.dataset.track,
      page_path: window.location.pathname,
      link_url: el instanceof HTMLAnchorElement ? el.href : undefined,
    });
  });
}
