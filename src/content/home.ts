import type { Faq, LabProject, Plan, ProcessPhase, Service } from "./types";

/**
 * Home page copy. Keywords are woven into natural sentences (never stuffed):
 * website design in Dubai / UAE, premium website design, premium design studio, 3D websites,
 * best website design agency.
 */

export const hero = {
  /** The H1 is the keyword-bearing line; the large display line below is visual. */
  h1: "Live from Abu Dhabi",
  display: { first: "Premiun", second: "Design", em: "Studio." },
  lede: "We design world-class websites that hold attention and leave a mark on your business.",
  soundHint: "Turn on sound for the full experience",
};

export const manifesto = {
  text: [
    "Every day, new websites launch across the Gulf. Most drift past and disappear. We make the rare ones with real ",
    { em: "pull" },
    ": considered in every pixel, alive in motion and built to move the people who matter to your ",
    { em: "business." },
  ] as (string | { em: string })[],
  facts: [
    { value: "AED 10–50k", label: "Fixed-price website projects, agreed before we start" },
    { value: "3–10 weeks", label: "From first workshop to launch day" },
    { value: "EN · ع", label: "English and Arabic, designed together" },
    { value: "100% custom", label: "No templates. Every site is made for one brand" },
  ],
};

export const services: Service[] = [
  {
    number: "01",
    title: "Brand websites",
    description:
      "Premium website design for companies in Dubai and the UAE that want to look like the leader of their category, from the first scroll.",
    tags: ["Strategy", "Design", "Build"],
    hue: 0.02,
    colors: ["#7fe6ff", "#1b3cff"],
    previewLabel: "Brand websites",
  },
  {
    number: "02",
    title: "Immersive & 3D",
    description:
      "3D websites built with WebGL, motion and scroll-driven stories that turn a visit into something people remember and share.",
    tags: ["Three.js", "Shaders", "Sound"],
    hue: 0.16,
    colors: ["#ff6a3d", "#5b1cff"],
    previewLabel: "Immersive & 3D",
  },
  {
    number: "03",
    title: "Launch pages",
    description:
      "Focused, high-impact pages for product launches, events and real estate releases, live in weeks.",
    tags: ["Campaigns", "Events", "Real estate"],
    hue: 0.32,
    colors: ["#c6f5ff", "#0b7a8f"],
    previewLabel: "Launch pages",
  },
  {
    number: "04",
    title: "E-commerce",
    description:
      "Stores that feel as considered as the products inside them, with checkout flows built to convert.",
    tags: ["Shopify", "Custom", "Payments"],
    hue: 0.46,
    colors: ["#ffd2a8", "#ff3d6e"],
    previewLabel: "E-commerce",
  },
  {
    number: "05",
    title: "Arabic & bilingual",
    description:
      "Arabic designed as a first language, with true right-to-left layouts and type chosen to work in both scripts.",
    tags: ["RTL", "Typography", "Localisation"],
    hue: 0.6,
    colors: ["#7fe6ff", "#ff6a3d"],
    previewLabel: "عربي · English",
  },
  {
    number: "06",
    title: "Design systems & care",
    description:
      "Components, guidelines and ongoing support that keep your site sharp long after launch day.",
    tags: ["Systems", "Support", "Growth"],
    hue: 0.78,
    colors: ["#b6ffd9", "#1a4bff"],
    previewLabel: "Systems & care",
  },
];

export const processPhases: ProcessPhase[] = [
  {
    number: "01",
    name: "Survey",
    timing: "Week 1",
    description:
      "We start by listening. A workshop with your team, a close look at your audience and a sweep of your competitors across the GCC. You leave with a clear brief and a dated plan.",
    deliverables: ["Discovery workshop", "Audience & competitor review", "Dated project plan"],
  },
  {
    number: "02",
    name: "Trajectory",
    timing: "Weeks 2–3",
    description:
      "Strategy becomes structure. We map the sitemap, shape the messaging in English and Arabic, and set the art direction that everything else follows.",
    deliverables: ["Sitemap & journeys", "Messaging & SEO plan", "Art direction"],
  },
  {
    number: "03",
    name: "Entry",
    timing: "Weeks 3–8",
    description:
      "Design and build run side by side. You review real, clickable work every week, with motion and 3D prototyped early so there are no surprises at the end.",
    deliverables: ["High-fidelity design", "Motion & WebGL prototypes", "Development & CMS"],
  },
  {
    number: "04",
    name: "Impact",
    timing: "Launch",
    description:
      "We test on the devices your customers actually use, tune for speed and search, then go live. Training, documentation and post-launch care come with it.",
    deliverables: ["Real-device QA", "Performance & SEO", "Launch & handover"],
  },
];

/**
 * Lab: live launches and self-initiated concepts. Concepts that use a real brand name are labelled
 * "Unofficial concept" or "Concept", matching how each site describes itself.
 */
export const labProjects: LabProject[] = [
  {
    name: "Velare Tide",
    kind: "3D showcase",
    sector: "Automotive",
    status: "Concept",
    url: "https://velare-tide-concept.vercel.app/",
    description:
      "An interactive 3D showcase for an electric grand tourer, shaped around the one force it can never outrun: the air.",
    image: { src: "/work/velare.webp", width: 1800, height: 1000 },
  },
  {
    name: "TOKEN2049 Dubai",
    kind: "Event site",
    sector: "Web3 event",
    status: "Unofficial concept",
    url: "https://token2049-dubai.vercel.app/",
    description:
      "An unofficial concept for the crypto conference's Dubai edition, with a live node field, a countdown and a desert at night.",
    image: { src: "/work/token.webp", width: 1800, height: 1250 },
  },
  {
    name: "Fasset UAE",
    kind: "Website",
    sector: "Fintech",
    status: "Concept",
    url: "https://fasset-uae.vercel.app/",
    description:
      "A website concept for a UAE digital asset platform: Bitcoin, tokenized gold and ready-made strategies, made simple.",
    image: { src: "/work/fasset.webp", width: 1800, height: 1500 },
  },
  {
    name: "INFINIA Chain",
    kind: "Product site",
    sector: "Blockchain",
    status: "Live",
    url: "https://infiniachain.infinialabs.ai/",
    description:
      "The site for a post-quantum digital money platform, with its self-custody wallet and public blockchain explorer.",
    image: { src: "/work/chain.webp", width: 1800, height: 1150 },
  },
  {
    name: "Arsh Balqees",
    kind: "Company site",
    sector: "Signage & print",
    status: "Live",
    url: "https://arsh-balqees.vercel.app/",
    description:
      "A website for an Abu Dhabi signage, print and vehicle branding company, finished like its halo-lit signs.",
    image: { src: "/work/arsh.webp", width: 1800, height: 3000 },
  },
  {
    name: "INFINIA Wallet",
    kind: "Web app",
    sector: "Self-custody",
    status: "Live",
    url: "https://wallet.infinialabs.ai/",
    description:
      "A self-custodial wallet for the native INF asset, with passkey sign-in, built on the One Infinia Design System.",
    image: { src: "/work/wallet.webp", width: 1800, height: 975 },
  },
];

export const plans: Plan[] = [
  {
    id: "meteor",
    name: "Silver",
    price: 10000,
    description:
      "A single, striking page for a launch, a campaign or a new venture that needs to look established from day one.",
    features: [
      "One page, up to 6 sections",
      "Custom art direction",
      "Responsive build with motion",
      "English or Arabic",
      "WhatsApp & contact integration",
    ],
    timeline: "Timeline: 3–4 weeks",
    brief: { type: "launch page", budget: "AED 10–20k" },
  },
  {
    id: "orbit",
    name: "Gold",
    price: 25000,
    description: "A complete brand website for companies ready to lead their category in the UAE and beyond.",
    features: [
      "Up to 8 pages",
      "Strategy, sitemap & copy direction",
      "Motion system & micro-interactions",
      "Bilingual EN / AR with true RTL",
      "CMS your team can edit",
      "SEO & analytics foundations",
    ],
    timeline: "Timeline: 5–7 weeks",
    badge: { label: "Most Wanted", tone: "ion" },
    variant: "featured",
    brief: { type: "brand website", budget: "AED 20–35k" },
  },
  {
    id: "impact",
    name: "Platinum",
    price: 50000,
    description:
      "An immersive flagship with 3D, WebGL and sound. The kind of website people send to each other.",
    features: [
      "Up to 15 pages",
      "Custom 3D scenes & shaders",
      "Scroll storytelling & sound design",
      "Bilingual EN / AR with true RTL",
      "Advanced CMS & integrations",
      "60 days of priority care",
    ],
    timeline: "Timeline: 8–10 weeks",
    // badge: { label: "Luxury", tone: "ember" },
    variant: "hot",
    brief: { type: "immersive 3D website", budget: "AED 35–50k" },
  },
];

export const homeFaqs: Faq[] = [
  {
    question: "How much does website design cost in Dubai and the UAE?",
    answer:
      "Our fixed-price packages start at AED 10,000 for a single launch page, AED 25,000 for a complete brand website and AED 50,000 for an immersive 3D website. Prices are in UAE dirhams and exclude 5% VAT. Larger platforms are scoped with you.",
  },
  {
    question: "How long does a website take?",
    answer:
      "Most projects launch in 3 to 10 weeks, depending on the package. In the first week you get a plan with real dates for every review and for launch day.",
  },
  {
    question: "Do you work with clients in Dubai?",
    answer:
      "Yes. Our studio is in Abu Dhabi, about 90 minutes from Dubai, and we hold workshops in person in Dubai or Abu Dhabi. We also work with clients in Saudi Arabia, Qatar, Kuwait, Bahrain and Oman.",
  },
  {
    question: "Do you build 3D websites?",
    answer:
      "Yes. 3D and immersive websites are our speciality. We use WebGL, custom shaders, scroll storytelling and sound, and we keep every 3D site fast, accessible and readable by search engines.",
  },
  {
    question: "Do you design in Arabic?",
    answer:
      "Yes. We design Arabic as a first language, with typography, layouts and motion made for right-to-left reading. Your Arabic site is designed alongside the English one rather than mirrored from it.",
  },
  {
    question: "How do I choose the best website design agency for my brand?",
    answer:
      "Look at the craft in the agency's own website, ask who will actually design and build your project, and insist on a fixed price with dated milestones. We publish our prices and our process on this page so you can judge for yourself.",
  },
  {
    question: "How do payments work?",
    answer:
      "Every project has a fixed price agreed up front: 50% to begin and 50% at launch. Prices are in UAE dirhams and exclude 5% VAT.",
  },
  {
    question: "What happens after launch?",
    answer:
      "You own everything: the design files, the code and the content. We train your team on the CMS, fix anything that comes up in the first 30 days, and Impact projects include 60 days of priority care.",
  },
];

export const contact = {
  projectTypes: [
    { value: "brand website", label: "Brand website" },
    { value: "immersive 3D website", label: "Immersive / 3D" },
    { value: "launch page", label: "Launch page" },
    { value: "e-commerce store", label: "E-commerce" },
    { value: "new project", label: "Something else" },
  ],
  budgets: ["AED 10–20k", "AED 20–35k", "AED 35–50k", "AED 50k+"],
};
