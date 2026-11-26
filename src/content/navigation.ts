/** Primary navigation. Hash links are prefixed with "/" so they also work from landing pages. */
export const primaryNav = [
  { label: "Studio", href: "/#studio", id: "studio" },
  { label: "Services", href: "/#services", id: "services" },
  { label: "Projects", href: "/#lab", id: "lab" },
  { label: "Process", href: "/#process", id: "process" },
  { label: "Pricing", href: "/#pricing", id: "pricing" },
  { label: "Contact", href: "/#contact", id: "contact" },
] as const;

/** Right-hand scroll indicator on the home page. `scene` matches a section's data-scene attribute. */
export const hudNav = [
  { label: "Orbit", href: "/#top", scene: "hero" },
  { label: "Studio", href: "/#studio", scene: "manifesto" },
  { label: "Services", href: "/#services", scene: "services" },
  { label: "Process", href: "/#process", scene: "process" },
  { label: "Projects", href: "/#lab", scene: "lab" },
  { label: "Pricing", href: "/#pricing", scene: "pricing" },
  { label: "Impact", href: "/#contact", scene: "contact" },
] as const;
