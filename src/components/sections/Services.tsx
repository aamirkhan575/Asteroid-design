import { services } from "@/content/home";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SplitHeading } from "@/components/ui/SplitText";
import { ArrowIcon } from "@/components/ui/Icons";

export function Services() {
  return (
    <>
      <section className="services" id="services" data-scene="services" aria-labelledby="services-title">
        <div className="sec-head">
          <div>
            <SectionLabel number="02">Services</SectionLabel>
            <h2 className="h2" id="services-title" data-split>
              <SplitHeading heading={{ lead: "Here's what we provide @", em: "Asteroid" }} />
            </h2>
          </div>
          <p data-reveal>
            Website design services for Dubai, Abu Dhabi and the wider UAE. Strategy, design, motion and code
            under one roof, so your idea arrives on screen exactly as it was imagined.
          </p>
        </div>

        <ul className="svc-list">
          {services.map((service) => (
            <li
              className="svc"
              key={service.number}
              data-hue={service.hue}
              data-c1={service.colors[0]}
              data-c2={service.colors[1]}
              data-name={service.previewLabel}
            >
              <span className="svc-n">{service.number}</span>
              <h3>{service.title}</h3>
              <p>
                {service.description}
                <span className="svc-tags">{service.tags.join(" · ")}</span>
              </p>
              <span className="go" aria-hidden="true">
                <ArrowIcon />
              </span>
            </li>
          ))}
        </ul>
      </section>

      <div className="svc-preview" id="svcPreview" aria-hidden="true">
        <div className="pv" />
        <div className="pv-orbit" />
        <div className="pv-label" />
      </div>
    </>
  );
}
