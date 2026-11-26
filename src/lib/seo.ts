import type { Metadata } from "next";
import { site } from "@/config/site";
import type { Faq, LandingPage, Plan } from "@/content/types";
import { absoluteUrl } from "./contact";

/* ------------------------------------------------------------------ */
/* Metadata                                                            */
/* ------------------------------------------------------------------ */

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  /** Use the root title as-is instead of the "%s | Asteroid" template. */
  absoluteTitle?: boolean;
};

/** Builds per-page metadata: canonical URL, Open Graph, Twitter card and keywords. */
export function buildMetadata({
  title,
  description,
  path,
  keywords,
  absoluteTitle,
}: PageMetaInput): Metadata {
  const url = absoluteUrl(path);
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords,
    alternates: { canonical: url, languages: { "en-AE": url, "x-default": url } },
    openGraph: {
      type: "website",
      url,
      title,
      description,
      siteName: site.legalName,
      locale: site.locale,
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

/* ------------------------------------------------------------------ */
/* JSON-LD structured data (schema.org)                                */
/* Only facts that are true and visible on the page are marked up.     */
/* No fake ratings or reviews: Google penalises self-served reviews.   */
/* ------------------------------------------------------------------ */

const ORG_ID = `${site.url}/#organization`;
const WEBSITE_ID = `${site.url}/#website`;

const postalAddress = {
  "@type": "PostalAddress",
  addressLocality: site.address.locality,
  addressRegion: site.address.region,
  addressCountry: site.address.countryCode,
};

const COUNTRIES = new Set(["United Arab Emirates", "Saudi Arabia", "Qatar", "Kuwait", "Bahrain", "Oman"]);
const toPlace = (name: string) => ({ "@type": COUNTRIES.has(name) ? "Country" : "City", name });
const areaServed = site.areaServed.map(toPlace);

/** The studio as an Organization and a ProfessionalService (local business) in one node. */
export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService"],
    "@id": ORG_ID,
    name: site.legalName,
    alternateName: site.name,
    url: site.url,
    logo: absoluteUrl("/icon.svg"),
    image: absoluteUrl("/opengraph-image.jpg"),
    description: site.description,
    slogan: site.tagline,
    foundingDate: String(site.foundingYear),
    email: site.contact.email,
    telephone: site.contact.phoneE164,
    priceRange: site.price.range,
    currenciesAccepted: site.price.currency,
    address: postalAddress,
    geo: { "@type": "GeoCoordinates", latitude: site.geo.latitude, longitude: site.geo.longitude },
    areaServed,
    knowsLanguage: ["en", "ar"],
    knowsAbout: [
      "Website design",
      "3D website design",
      "WebGL",
      "UX design",
      "Bilingual Arabic and English websites",
      "E-commerce websites",
      "Search engine optimisation",
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        telephone: site.contact.phoneE164,
        email: site.contact.email,
        areaServed: ["AE", "SA", "QA", "KW", "BH", "OM"],
        availableLanguage: ["English", "Arabic"],
      },
    ],
    ...(site.social.length ? { sameAs: site.social } : {}),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: site.url,
    name: site.legalName,
    description: site.description,
    inLanguage: site.language,
    publisher: { "@id": ORG_ID },
  };
}

/** Pricing packages as an OfferCatalog attached to the website design service. */
export function servicesSchema(plans: Plan[]) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${site.url}/#website-design-service`,
    serviceType: "Website design",
    name: "Premium website design in Dubai and the UAE",
    provider: { "@id": ORG_ID },
    areaServed,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Website design packages",
      itemListElement: plans.map((plan) => ({
        "@type": "Offer",
        name: `${plan.name} website package`,
        description: plan.description,
        price: plan.price,
        priceCurrency: site.price.currency,
        url: absoluteUrl("/#pricing"),
        availability: "https://schema.org/InStock",
        priceSpecification: {
          "@type": "PriceSpecification",
          price: plan.price,
          priceCurrency: site.price.currency,
          valueAddedTaxIncluded: false,
        },
      })),
    },
  };
}

export function landingServiceSchema(page: LandingPage) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${absoluteUrl(`/${page.slug}`)}#service`,
    serviceType: page.serviceType,
    name: page.metaTitle.split("|")[0].trim(),
    description: page.metaDescription,
    url: absoluteUrl(`/${page.slug}`),
    provider: { "@id": ORG_ID },
    areaServed: page.areaServed.map(toPlace),
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: site.price.currency,
      lowPrice: site.price.from,
      highPrice: site.price.to,
      offerCount: 3,
    },
  };
}

export function faqSchema(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function webPageSchema({
  path,
  title,
  description,
}: {
  path: string;
  title: string;
  description: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${absoluteUrl(path)}#webpage`,
    url: absoluteUrl(path),
    name: title,
    description,
    inLanguage: site.language,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    primaryImageOfPage: absoluteUrl("/opengraph-image.jpg"),
  };
}
