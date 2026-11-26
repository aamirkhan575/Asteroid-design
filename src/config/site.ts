/**
 * Single source of truth for business details.
 * Change the phone number, email or address here and it updates everywhere:
 * header, footer, contact form, WhatsApp links, JSON-LD structured data and llms.txt.
 */
export const site = {
  name: "Asteroid",
  legalName: "Asteroid Design Studio",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://asteroid.design").replace(/\/$/, ""),
  tagline: "Premium Design Studio",
  description:
    "Asteroid is a premium website design studio in the UAE. We design and build immersive 3D websites for brands in Dubai, Abu Dhabi and across the GCC. Fixed-price projects from AED 10,000.",
  locale: "en_AE",
  language: "en-AE",
  foundingYear: 2026,

  contact: {
    phoneDisplay: "+971 55 283 0119",
    phoneE164: "+971552830119",
    /** International format without "+" for wa.me links. */
    whatsapp: "971552830119",
    email: "hi@asteroid.design",
  },

  address: {
    locality: "Abu Dhabi",
    region: "Abu Dhabi",
    countryCode: "AE",
    countryName: "United Arab Emirates",
  },
  geo: { latitude: 24.4539, longitude: 54.3773 },

  /** Places we actively serve. Used for copy, the footer radar and structured data. */
  areaServed: [
    "Dubai",
    "Abu Dhabi",
    "Sharjah",
    "United Arab Emirates",
    "Saudi Arabia",
    "Qatar",
    "Kuwait",
    "Bahrain",
    "Oman",
  ],

  price: { currency: "AED", from: 10000, to: 50000, range: "AED 10,000 – AED 50,000" },

  /** Add public profile URLs here (LinkedIn, Instagram, Behance, Dribbble). They become schema.org sameAs links. */
  social: [] as string[],

  status: "Taking projects for 2027",
} as const;

export type Site = typeof site;
