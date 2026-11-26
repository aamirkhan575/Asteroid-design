import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLandingPage, landingPages } from "@/content/landing-pages";
import { breadcrumbSchema, buildMetadata, faqSchema, landingServiceSchema, webPageSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { LandingTemplate } from "@/components/landing/LandingTemplate";

/** Only the slugs defined in content/landing-pages.ts exist; everything else is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return landingPages.map((page) => ({ slug: page.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = getLandingPage((await params).slug);
  if (!page) return {};
  return buildMetadata({
    title: page.metaTitle,
    absoluteTitle: true,
    description: page.metaDescription,
    path: `/${page.slug}`,
    keywords: page.keywords,
  });
}

export default async function LandingRoute({ params }: Props) {
  const page = getLandingPage((await params).slug);
  if (!page) notFound();

  const path = `/${page.slug}`;
  return (
    <>
      <LandingTemplate page={page} />
      <JsonLd
        data={[
          webPageSchema({ path, title: page.metaTitle, description: page.metaDescription }),
          landingServiceSchema(page),
          faqSchema(page.faqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: page.breadcrumb, path },
          ]),
        ]}
      />
    </>
  );
}
