import type { Runtime } from "../core/runtime";
import { qs } from "../core/dom";

export const abuDhabiTime = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Dubai",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
});

/** Live Abu Dhabi time in the contact card. */
export function initClock(rt: Runtime): void {
  const el = qs("#clock");
  if (!el) return;
  const update = () => (el.textContent = `Abu Dhabi ${abuDhabiTime.format(new Date())} GST`);
  update();
  rt.life.interval(update, 1000);
}
