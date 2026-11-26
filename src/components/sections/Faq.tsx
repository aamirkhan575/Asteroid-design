import type { Faq as FaqItem, Heading } from "@/content/types";
import { SplitHeading } from "@/components/ui/SplitText";

type FaqProps = {
  faqs: FaqItem[];
  heading?: Heading;
  id?: string;
};

/** Accessible FAQ built on native <details>. Answers are in the HTML, so search engines can read them. */
export function Faq({ faqs, heading = { lead: "Before you", em: "ask" }, id = "faq" }: FaqProps) {
  return (
    <section className="faq" id={id} data-scene="faq" aria-labelledby={`${id}-title`}>
      <div className="faq-wrap">
        <div>
          <span className="label">Questions</span>
          <h2 className="h2" id={`${id}-title`} data-split>
            <SplitHeading heading={heading} />
          </h2>
        </div>
        <div className="faq-list">
          {faqs.map((faq) => (
            <details key={faq.question}>
              <summary>
                <h3 className="faq-q">{faq.question}</h3>
                <span className="pm" aria-hidden="true" />
              </summary>
              <div className="faq-a">
                <p>{faq.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
