import type { LandingPage } from "./types";

/**
 * Keyword landing pages. Each page targets one keyword cluster with unique copy, its own H1,
 * FAQs and structured data. Add a new page by appending an object here: the route, sitemap entry,
 * metadata, breadcrumbs and JSON-LD are all generated from this file.
 *
 * Keyword map
 *  /website-design-dubai  → website design in Dubai, premium website design Dubai, premium design studio Dubai
 *  /website-design-uae    → website design in UAE, premium website design UAE, best website design agency
 *  /3d-website-design     → 3D website, 3D website design Dubai/UAE, immersive WebGL websites
 */
export const landingPages: LandingPage[] = [
  {
    slug: "website-design-dubai",
    metaTitle: "Website Design in Dubai | Premium Web Design Studio",
    metaDescription:
      "Premium website design for Dubai brands. Custom, bilingual and 3D websites from Asteroid, a design studio serving Dubai. Fixed prices from AED 10,000.",
    keywords: [
      "website design in Dubai",
      "website design Dubai",
      "premium website design Dubai",
      "web design company Dubai",
      "premium design studio Dubai",
      "best website design agency Dubai",
    ],
    breadcrumb: "Website design in Dubai",
    eyebrow: "Website design · Dubai",
    h1: { lead: "Premium website design", em: "in Dubai" },
    lede: "Dubai is one of the most competitive markets in the world to win attention online. Asteroid designs and builds custom websites for Dubai brands that need to look as ambitious as they are, with fixed prices and launch dates you can plan around.",
    intro: {
      title: { lead: "A design studio for", em: "Dubai brands" },
      paragraphs: [
        "Your customers in Dubai compare you with the best brands in the world, often on their phone, often in a few seconds. A template website will not survive that comparison. We start every project with your audience and your competitors in Dubai, then design a website that feels unmistakably yours.",
        "Our studio is in Abu Dhabi, about 90 minutes from Downtown Dubai, and we run workshops in person with Dubai teams in DIFC, Business Bay, Dubai Marina and beyond. Every project is designed in English and Arabic when you need both, built to load fast on mobile and set up so search engines understand exactly what you offer.",
        "Whether you are launching a new venture from Dubai, repositioning an established company or releasing a real estate project, we bring strategy, design, motion and development under one roof so nothing gets lost between agencies.",
      ],
    },
    features: {
      title: { lead: "What you get with", em: "Asteroid" },
      items: [
        {
          title: "Custom design, no templates",
          body: "Every layout, animation and detail is designed for your brand and your Dubai audience.",
        },
        {
          title: "Bilingual by design",
          body: "English and Arabic designed together, with true right-to-left layouts for Arabic readers.",
        },
        {
          title: "Built to rank",
          body: "Semantic structure, fast loading, structured data and an SEO plan for the searches your customers make in Dubai.",
        },
        {
          title: "3D and motion when it matters",
          body: "Immersive WebGL scenes and scroll storytelling for brands that want to be remembered.",
        },
        {
          title: "Fixed price in AED",
          body: "Clear packages from AED 10,000 to AED 50,000, agreed before we start, with no hourly surprises.",
        },
        {
          title: "In-person workshops",
          body: "Kick-off and review sessions with your team in Dubai or at our Abu Dhabi studio.",
        },
      ],
    },
    faqs: [
      {
        question: "How much does a website cost in Dubai?",
        answer:
          "Our website design packages cost AED 10,000 for a launch page, AED 25,000 for a complete brand website and AED 50,000 for an immersive 3D website, excluding 5% VAT. Larger platforms are quoted after a short discovery call.",
      },
      {
        question: "Is Asteroid based in Dubai?",
        answer:
          "Our studio is in Abu Dhabi and we serve Dubai brands, with in-person workshops in Dubai whenever you need them.",
      },
      {
        question: "How long does website design take for a Dubai business?",
        answer:
          "Most Dubai projects launch in 3 to 10 weeks depending on the package. You receive a dated plan in the first week.",
      },
      {
        question: "Can you design my website in Arabic and English?",
        answer:
          "Yes. We design both languages together so the Arabic site feels native, with proper right-to-left layouts and Arabic typography.",
      },
    ],
    serviceType: "Website design",
    areaServed: ["Dubai", "United Arab Emirates"],
    scene: "hero",
  },
  {
    slug: "website-design-uae",
    metaTitle: "Website Design in UAE | Premium Website Design Agency",
    metaDescription:
      "Premium website design across the UAE from Asteroid, an Abu Dhabi design studio. Custom, bilingual and 3D websites with fixed prices from AED 10,000.",
    keywords: [
      "website design in UAE",
      "website design UAE",
      "premium website design UAE",
      "best website design agency UAE",
      "premium design studio UAE",
      "web design Abu Dhabi",
    ],
    breadcrumb: "Website design in the UAE",
    eyebrow: "Website design · United Arab Emirates",
    h1: { lead: "Website design", em: "across the UAE" },
    lede: "From our studio in Abu Dhabi, Asteroid designs premium websites for brands in Dubai, Abu Dhabi, Sharjah and every emirate. Strategy, design, 3D, motion and development, delivered by one senior studio at a fixed price.",
    intro: {
      title: { lead: "A premium design studio", em: "made in the UAE" },
      paragraphs: [
        "The UAE is home to some of the most ambitious brands in the region, and their websites need to match. We design for the way people in the Emirates actually browse: mobile first, bilingual, impatient with slow pages and quick to judge quality.",
        "Every Asteroid website is custom. We research your audience and competitors, plan your content and search strategy, and then design and build a site that is fast, accessible and easy for your team to update. When a brand needs to stand out further, we add 3D scenes, motion and sound that turn a website into an experience.",
        "Choosing the best website design agency for your brand comes down to three questions: is the craft visible in their own work, do you know who will build your site, and is the price fixed? We publish our packages, our process and our timelines so you can decide with confidence.",
      ],
    },
    features: {
      title: { lead: "Why brands choose", em: "Asteroid" },
      items: [
        {
          title: "Senior studio, one team",
          body: "Strategy, design and development under one roof, from the first workshop to launch day.",
        },
        {
          title: "Arabic and English",
          body: "Bilingual websites designed for both scripts, never a mirrored afterthought.",
        },
        {
          title: "Search-ready from day one",
          body: "Technical SEO, structured data and Core Web Vitals built into every project.",
        },
        {
          title: "Immersive when it counts",
          body: "3D, WebGL and sound design for launches and flagships that need to be talked about.",
        },
        {
          title: "Transparent pricing",
          body: "Fixed packages in AED from 10,000 to 50,000, with 50% to start and 50% at launch.",
        },
        {
          title: "Care after launch",
          body: "CMS training, documentation and 30 days of fixes, with priority care on Impact projects.",
        },
      ],
    },
    faqs: [
      {
        question: "Which emirates do you work in?",
        answer:
          "All of them, from Abu Dhabi and Dubai to Sharjah and the northern emirates. We also work with brands in Saudi Arabia, Qatar, Kuwait, Bahrain and Oman.",
      },
      {
        question: "How much does website design cost in the UAE?",
        answer:
          "Our fixed packages are AED 10,000, AED 25,000 and AED 50,000, excluding 5% VAT. Each one includes custom design, responsive development and SEO foundations.",
      },
      {
        question: "Do you provide SEO with website design?",
        answer:
          "Every website we build includes technical SEO: semantic structure, metadata, structured data, sitemaps, fast loading and a keyword plan for your main pages.",
      },
      {
        question: "Can my team update the website after launch?",
        answer:
          "Yes. Orbit and Impact projects include a CMS your team can edit, with training and documentation at handover.",
      },
    ],
    serviceType: "Website design",
    areaServed: ["United Arab Emirates", "Dubai", "Abu Dhabi", "Sharjah"],
    scene: "hero",
  },
  {
    slug: "3d-website-design",
    metaTitle: "3D Website Design in Dubai & UAE | Immersive WebGL Sites",
    metaDescription:
      "Immersive 3D website design for brands in Dubai and the UAE. WebGL, shaders, motion and sound, built fast and SEO-friendly. Impact package from AED 50,000.",
    keywords: [
      "3D website",
      "3D website design",
      "3D website design Dubai",
      "3D website UAE",
      "immersive website design",
      "WebGL website",
    ],
    breadcrumb: "3D website design",
    eyebrow: "3D & immersive websites · Dubai & UAE",
    h1: { lead: "3D website design", em: "that people share" },
    lede: "A 3D website turns a visit into an experience. Asteroid designs immersive WebGL websites for brands in Dubai and across the UAE, with motion, sound and storytelling that make people stop scrolling.",
    intro: {
      title: { lead: "Why build a", em: "3D website?" },
      paragraphs: [
        "Most websites are read and forgotten. A well-made 3D website is explored, remembered and shared. For a product launch, a real estate release, a luxury brand or a technology company, that difference shows up in time on site, enquiries and the conversations your brand starts.",
        "We build 3D websites with Three.js, WebGL and custom shaders, choreographed to scroll and designed around your story. The asteroid you see on this page is one example: a live 3D object that reacts to your cursor, your scroll and the section you are reading.",
        "Immersive does not mean slow or invisible to Google. Our 3D websites render their content as real HTML, load the 3D layer after the page is readable, respect reduced-motion settings and keep Core Web Vitals in check, so they rank as well as they impress.",
      ],
    },
    features: {
      title: { lead: "What goes into", em: "an immersive build" },
      items: [
        {
          title: "Custom 3D scenes",
          body: "Objects, environments and products modelled or generated for your brand.",
        },
        {
          title: "Shaders and light",
          body: "Custom GLSL materials, gradients and post-processing for a distinctive look.",
        },
        {
          title: "Scroll storytelling",
          body: "Camera moves and transitions choreographed to your narrative.",
        },
        {
          title: "Sound design",
          body: "Optional generative soundtrack and interaction sounds, always user controlled.",
        },
        {
          title: "Performance budget",
          body: "Adaptive quality for phones, lazy-loaded 3D and fast first paint.",
        },
        {
          title: "SEO-friendly by design",
          body: "Real HTML content, structured data and accessible fallbacks for every scene.",
        },
      ],
    },
    faqs: [
      {
        question: "How much does a 3D website cost?",
        answer:
          "Our Impact package for immersive 3D websites starts at AED 50,000 excluding VAT. Smaller 3D moments can be added to Orbit projects from AED 25,000.",
      },
      {
        question: "Do 3D websites hurt SEO?",
        answer:
          "Not when they are built properly. We render all content as HTML, load 3D after the page is readable and optimise for Core Web Vitals, so search engines can index everything.",
      },
      {
        question: "Will a 3D website work on mobile?",
        answer:
          "Yes. We adapt detail and effects to each device so phones get a smooth experience, and we provide fallbacks for older devices.",
      },
      {
        question: "How long does a 3D website take?",
        answer: "Immersive projects usually launch in 8 to 10 weeks, including prototyping the 3D early.",
      },
    ],
    serviceType: "3D website design",
    areaServed: ["Dubai", "Abu Dhabi", "United Arab Emirates"],
    scene: "contact",
  },
];

export function getLandingPage(slug: string): LandingPage | undefined {
  return landingPages.find((page) => page.slug === slug);
}
