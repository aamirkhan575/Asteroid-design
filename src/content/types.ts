/** Shared content types. Content lives in plain TypeScript so it is typed, searchable and easy to edit. */

/** A display heading with an optional italic "emphasis" phrase, e.g. "What we put" + "into orbit". */
export type Heading = { lead: string; em?: string; after?: string };

export type Faq = { question: string; answer: string };

export type Service = {
  number: string;
  title: string;
  description: string;
  tags: string[];
  /** Hue shift applied to the 3D asteroid while this row is hovered (0–1). */
  hue: number;
  /** Two colours for the floating hover preview. */
  colors: [string, string];
  previewLabel: string;
};

export type ProcessPhase = {
  number: string;
  name: string;
  timing: string;
  description: string;
  deliverables: string[];
};

export type Plan = {
  id: "meteor" | "orbit" | "impact";
  name: string;
  price: number;
  description: string;
  features: string[];
  timeline: string;
  badge?: { label: string; tone: "ion" | "ember" };
  variant?: "featured" | "hot";
  /** Pre-selects the contact form when the plan button is used. */
  brief: { type: string; budget: string };
};

export type LabProject = {
  name: string;
  /** Short type label, e.g. "3D showcase". */
  kind: string;
  sector: string;
  /** "Live" for launched products, "Concept" / "Unofficial concept" for self-initiated work. */
  status: "Live" | "Concept" | "Unofficial concept";
  url: string;
  description: string;
  /**
   * Screenshot of the live site in /public/work. Use a full-page capture about 1800px wide:
   * on hover the image scrolls inside its frame, so taller captures give a longer preview.
   */
  image: { src: string; width: number; height: number };
};

export type Market = { name: string; latitude: number; longitude: number };

export type LandingPage = {
  slug: string;
  /** <title>, kept under ~60 characters. */
  metaTitle: string;
  /** Meta description, kept under ~155 characters. */
  metaDescription: string;
  keywords: string[];
  breadcrumb: string;
  eyebrow: string;
  h1: Heading;
  lede: string;
  intro: { title: Heading; paragraphs: string[] };
  features: { title: Heading; items: { title: string; body: string }[] };
  faqs: Faq[];
  serviceType: string;
  areaServed: string[];
  /** Scene preset the 3D asteroid uses on this page. */
  scene: "hero" | "contact";
};
