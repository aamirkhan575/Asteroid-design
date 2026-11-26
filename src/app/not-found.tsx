import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { landingPages } from "@/content/landing-pages";

export const metadata: Metadata = { title: "Lost in space", robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <section className="lp-hero" data-scene="lp" aria-labelledby="nf-title">
      <span className="eyebrow">Error 404 · Signal lost</span>
      <h1 className="lp-title" id="nf-title">
        This page drifted <em className="nf-em">out of orbit.</em>
      </h1>
      <p className="hero-lede">
        The page you are looking for does not exist or has moved. Try one of these instead.
      </p>
      <div className="hero-ctas">
        <ButtonLink href="/" arrow>
          Back to Asteroid
        </ButtonLink>
        {landingPages.map((page) => (
          <ButtonLink key={page.slug} href={`/${page.slug}`} variant="ghost">
            {page.breadcrumb}
          </ButtonLink>
        ))}
      </div>
    </section>
  );
}
