import { Fragment } from "react";
import { manifesto } from "@/content/home";
import { marqueeCities } from "@/content/markets";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { StarIcon } from "@/components/ui/Icons";

/** Splits plain text into words for the scroll-scrubbed reveal. */
function ScrubWords({ text, highlight = false }: { text: string; highlight?: boolean }) {
  const parts = text.split(/(\s+)/);
  return (
    <>
      {parts.map((part, i) =>
        /^\s+$/.test(part) || !part ? (
          <Fragment key={i}>{part}</Fragment>
        ) : (
          <span key={i} className={highlight ? "mw hl" : "mw"}>
            {part}
          </span>
        ),
      )}
    </>
  );
}

export function Manifesto() {
  return (
    <section className="manifesto" id="studio" data-scene="manifesto" aria-labelledby="studio-title">
      <SectionLabel number="01">Studio</SectionLabel>
      <h2 className="sr" id="studio-title">
        About Asteroid, a premium design studio in the UAE
      </h2>
      <p className="manifesto-text" id="manifesto">
        {manifesto.text.map((part, i) =>
          typeof part === "string" ? (
            <ScrubWords key={i} text={part} />
          ) : (
            <ScrubWords key={i} text={part.em} highlight />
          ),
        )}
      </p>
      <div className="facts">
        {manifesto.facts.map((fact) => (
          <div className="fact" data-reveal key={fact.value}>
            <b>
              {fact.value.includes("ع") ? (
                <>
                  EN ·{" "}
                  <span className="ar-g" lang="ar">
                    ع
                  </span>
                </>
              ) : (
                fact.value
              )}
            </b>
            <span>{fact.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Marquee() {
  const items = [...marqueeCities, ...marqueeCities];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="mq-track" id="mqTrack">
        {items.map((city, i) => (
          <span className="mq-item" key={i}>
            <span className={i % 2 ? "o" : undefined}>{city}</span>
            <StarIcon />
          </span>
        ))}
      </div>
    </div>
  );
}
