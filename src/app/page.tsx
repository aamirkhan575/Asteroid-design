import type { Metadata } from "next";
import { homeFaqs, plans } from "@/content/home";
import { buildMetadata, faqSchema, servicesSchema, webPageSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Hud, Loader } from "@/components/layout/Chrome";
import { Hero } from "@/components/sections/Hero";
import { Manifesto, Marquee } from "@/components/sections/Manifesto";
import { Services } from "@/components/sections/Services";
import { Process } from "@/components/sections/Process";
import { Lab } from "@/components/sections/Lab";
import { Pricing } from "@/components/sections/Pricing";
import { Faq } from "@/components/sections/Faq";
import { Contact } from "@/components/sections/Contact";

const TITLE = "Asteroid | Premium Website Design Studio in Dubai & UAE";
const DESCRIPTION =
  "Premium website design studio in the UAE. Asteroid designs immersive 3D websites for brands in Dubai, Abu Dhabi and the GCC. Fixed prices from AED 10,000.";

export const metadata: Metadata = buildMetadata({
  title: TITLE,
  absoluteTitle: true,
  description: DESCRIPTION,
  path: "/",
  keywords: [
    "website design in Dubai",
    "website design in UAE",
    "premium website design Dubai",
    "premium website design UAE",
    "premium design studio UAE",
    "premium design agency Dubai",
    "best website design agency",
    "3D website",
    "3D website design Dubai",
    "web design Abu Dhabi",
  ],
});

export default function HomePage() {
  return (
    <>
      <Loader />
      <Hud />
      <Hero />
      <Manifesto />
      <Marquee />
      <Services />
      <Process />
      <Lab />
      <Pricing />
      <Faq faqs={homeFaqs} />
      <Contact />
      <JsonLd
        data={[
          webPageSchema({ path: "/", title: TITLE, description: DESCRIPTION }),
          servicesSchema(plans),
          faqSchema(homeFaqs),
        ]}
      />
    </>
  );
}
