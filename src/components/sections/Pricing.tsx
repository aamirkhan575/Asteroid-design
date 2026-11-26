import { plans } from "@/content/home";
import type { Plan } from "@/content/types";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SplitHeading } from "@/components/ui/SplitText";
import { ArrowIcon, CheckIcon } from "@/components/ui/Icons";
import { RollText } from "@/components/ui/Button";

export function PlanCard({ plan }: { plan: Plan }) {
  const variantClass = plan.variant === "featured" ? "is-featured" : plan.variant === "hot" ? "is-hot" : "";
  return (
    <article className={`price ${variantClass}`} data-reveal>
      <div className="pr-top">
        <h3 className="pr-name">{plan.name}</h3>
        {plan.badge && (
          <span className={`pr-badge ${plan.badge.tone === "ember" ? "hot" : ""}`}>{plan.badge.label}</span>
        )}
      </div>
      <p className="pr-desc">{plan.description}</p>
      <p className="pr-amt">
        <small>AED</small>
        <b data-price={plan.price}>{plan.price.toLocaleString("en-US")}</b>
      </p>
      <ul className="pr-list">
        {plan.features.map((feature) => (
          <li key={feature}>
            <CheckIcon />
            {feature}
          </li>
        ))}
      </ul>
      <p className="pr-time">{plan.timeline}</p>
      <a
        className="price-cta"
        href="/#contact"
        data-brief-type={plan.brief.type}
        data-brief-budget={plan.brief.budget}
        data-track={`plan_${plan.id}`}
      >
        <RollText label={`Choose ${plan.name}`} hover={`Start with ${plan.name}`} />
        <span className="ic">
          <ArrowIcon />
        </span>
      </a>
    </article>
  );
}

export function Pricing() {
  return (
    <section className="pricing" id="pricing" data-scene="pricing" aria-labelledby="pricing-title">
      <div className="sec-head">
        <div>
          <SectionLabel number="05">Offers</SectionLabel>
          <h2 className="h2" id="pricing-title" data-split>
            <SplitHeading heading={{ lead: "Clear pricing.", em: "No surprises." }} />
          </h2>
        </div>
        <p data-reveal>
          Website design prices in Dubai and the UAE, published up front. Fixed-price packages in UAE dirhams,
          agreed before we begin. Prices exclude 5% VAT.
        </p>
      </div>

      <div className="price-grid">
        {plans.map((plan) => (
          <PlanCard plan={plan} key={plan.id} />
        ))}
      </div>

      <div className="price-note" data-reveal>
        <span>
          <strong>Planning something bigger?</strong> Platforms, portals and multi-market launches are scoped
          with you, from AED 50,000.
        </span>
        <a href="/#contact" data-scroll data-brief-budget="AED 50k+">
          Tell us about it
        </a>
      </div>
    </section>
  );
}
