import { site } from "@/config/site";

export const DEFAULT_WHATSAPP_MESSAGE = "Hi Asteroid, I'd like to talk about a new website.";

/** wa.me deep link, optionally with a pre-filled message. */
export function whatsappUrl(message?: string): string {
  const base = `https://wa.me/${site.contact.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const telUrl = `tel:${site.contact.phoneE164}`;

export function mailtoUrl(subject?: string, body?: string): string {
  const params = new URLSearchParams();
  if (subject) params.set("subject", subject);
  if (body) params.set("body", body);
  const query = params.toString().replace(/\+/g, "%20");
  return `mailto:${site.contact.email}${query ? `?${query}` : ""}`;
}

/** Absolute URL for a path on the site, e.g. absoluteUrl("/website-design-dubai"). */
export function absoluteUrl(path = "/"): string {
  return `${site.url}${path === "/" ? "" : path}`;
}
