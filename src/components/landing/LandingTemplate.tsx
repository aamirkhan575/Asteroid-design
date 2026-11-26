import type { LandingPage } from "@/content/types";
import { landingPages } from "@/content/landing-pages";
import { plans, processPhases } from "@/content/home";
import { ButtonLink } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SplitHeading } from "@/components/ui/SplitText";
import { PlanCard } from "@/components/sections/Pricing";
import { Faq } from "@/components/sections/Faq";
import { whatsappUrl } from "@/lib/contact";

/** Shared layout for keyword landing pages. All copy comes from content/landing-pages.ts. */
export function LandingTemplate({ page }: { page: LandingPage }) {
  const related = landingPages.filter((p) => p.slug !== page.slug);
  return (
    <>
      <section
        className="lp-hero"
        id="top"
        data-scene={page.scene === "contact" ? "lp-hot" : "lp"}
        aria-labelledby="lp-title"
      >
        <nav className="crumbs" aria-label="Breadcrumb">
          <ol>
            <li>
              <a href="/">Home</a>
            </li>
            <li aria-current="page">{page.breadcrumb}</li>
          </ol>
        </nav>
        <span className="eyebrow">{page.eyebrow}</span>
        <h1 className="lp-title" id="lp-title" data-split>
          <SplitHeading heading={page.h1} breakBeforeEm />
        </h1>
        <p className="hero-lede lp-lede" data-reveal>
          {page.lede}
        </p>
        <div className="hero-ctas" data-reveal>
          <ButtonLink href="#lp-contact" arrow data-scroll>
            Start a project
          </ButtonLink>
          <ButtonLink
            href={whatsappUrl(`Hi Asteroid, I found you through your ${page.breadcrumb.toLowerCase()} page.`)}
            variant="ghost"
            target="_blank"
            rel="noopener"
            hoverLabel="Opens WhatsApp"
            data-track={`lp_whatsapp_${page.slug}`}
          >
            Chat on WhatsApp
          </ButtonLink>
        </div>
      </section>

      <section className="lp-intro" data-scene="lp-side" aria-labelledby="lp-intro-title">
        <div className="lp-intro-grid">
          <h2 className="h2" id="lp-intro-title" data-split>
            <SplitHeading heading={page.intro.title} />
          </h2>
          <div className="lp-prose">
            {page.intro.paragraphs.map((paragraph, i) => (
              <p key={i} data-reveal>
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="lp-features" aria-labelledby="lp-features-title">
        <div className="sec-head">
          <div>
            <SectionLabel>Why Asteroid</SectionLabel>
            <h2 className="h2" id="lp-features-title" data-split>
              <SplitHeading heading={page.features.title} />
            </h2>
          </div>
        </div>
        <ul className="lp-grid">
          {page.features.items.map((item, i) => (
            <li className="lp-card" key={item.title} data-reveal>
              <span className="lp-n">{String(i + 1).padStart(2, "0")}</span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="lp-process" aria-labelledby="lp-process-title">
        <div className="sec-head">
          <div>
            <SectionLabel>Process</SectionLabel>
            <h2 className="h2" id="lp-process-title" data-split>
              <SplitHeading heading={{ lead: "Four phases,", em: "real dates" }} />
            </h2>
          </div>
          <p data-reveal>
            Every project follows the same clear path. <a href="/#process">See the full process</a>.
          </p>
        </div>
        <ol className="lp-steps">
          {processPhases.map((phase) => (
            <li key={phase.number} data-reveal>
              <span className="lp-n">
                {phase.number} · {phase.timing}
              </span>
              <h3>{phase.name}</h3>
              <p>{phase.description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="pricing lp-pricing" data-scene="pricing" aria-labelledby="lp-pricing-title">
        <div className="sec-head">
          <div>
            <SectionLabel>Investment</SectionLabel>
            <h2 className="h2" id="lp-pricing-title" data-split>
              <SplitHeading heading={{ lead: "Fixed prices", em: "in AED" }} />
            </h2>
          </div>
          <p data-reveal>Three packages, agreed before we begin. Prices exclude 5% VAT.</p>
        </div>
        <div className="price-grid">
          {plans.map((plan) => (
            <PlanCard plan={plan} key={plan.id} />
          ))}
        </div>
      </section>

      <Faq faqs={page.faqs} id="lp-faq" heading={{ lead: "Common", em: "questions" }} />

      <section className="lp-cta" id="lp-contact" data-scene="contact" aria-labelledby="lp-cta-title">
        <SectionLabel>Impact</SectionLabel>
        <h2 className="contact-title" id="lp-cta-title">
          <span className="line" data-split-line>
            <span className="wi">Ready for</span>
          </span>
          <span className="line" data-split-line>
            <span className="wi">
              <em>impact?</em>
            </span>
          </span>
        </h2>
        <div className="hero-ctas" data-reveal>
          <ButtonLink href="/#contact" arrow>
            Write your brief
          </ButtonLink>
          <ButtonLink
            href={whatsappUrl()}
            variant="ghost"
            target="_blank"
            rel="noopener"
            hoverLabel="Opens WhatsApp"
            data-track={`lp_cta_whatsapp_${page.slug}`}
          >
            WhatsApp the studio
          </ButtonLink>
        </div>
        <nav className="lp-related" aria-label="Related services">
          <span className="label">Related</span>
          <ul>
            {related.map((p) => (
              <li key={p.slug}>
                <a href={`/${p.slug}`}>{p.breadcrumb}</a>
              </li>
            ))}
            <li>
              <a href="/">Asteroid home</a>
            </li>
          </ul>
        </nav>
      </section>
    </>
  );
}
