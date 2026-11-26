import { contact } from "@/content/home";
import { site } from "@/config/site";
import { mailtoUrl, telUrl, whatsappUrl } from "@/lib/contact";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowIcon } from "@/components/ui/Icons";

function DirectRow({
  href,
  label,
  value,
  external,
}: {
  href: string;
  label: string;
  value: string;
  external?: boolean;
}) {
  return (
    <a
      className="direct-row"
      href={href}
      {...(external ? { target: "_blank", rel: "noopener" } : {})}
      data-track={`contact_${label.toLowerCase()}`}
    >
      <span>
        <small>{label}</small>
        <strong>{value}</strong>
      </span>
      <span className="go" aria-hidden="true">
        <ArrowIcon />
      </span>
    </a>
  );
}

/**
 * Brief builder. There is no server form: choices are written into a WhatsApp or email message
 * (see experience/modules/brief.ts). Without JavaScript the buttons still open WhatsApp and email.
 */
export function Contact() {
  return (
    <section className="contact" id="contact" data-scene="contact" aria-labelledby="contact-title">
      <SectionLabel number="06">Collaboration</SectionLabel>
      <h2 className="contact-title" id="contact-title">
        <span className="line" data-split-line>
          <span className="wi">Let’s build</span>
        </span>
        <span className="line" data-split-line>
          <span className="wi">
            <em>your website.</em>
          </span>
        </span>
      </h2>

      <div className="contact-grid">
        <form className="brief" id="brief" noValidate data-reveal aria-label="Project brief">
          <fieldset>
            <legend>What are you building?</legend>
            <div className="chips">
              {contact.projectTypes.map((type, i) => (
                <label className="chip" key={type.value}>
                  <input type="radio" name="type" id={`type-${i}`} value={type.value} />
                  <span>{type.label}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend>Budget</legend>
            <div className="chips">
              {contact.budgets.map((budget, i) => (
                <label className="chip" key={budget}>
                  <input type="radio" name="budget" id={`budget-${i}`} value={budget} />
                  <span>{budget}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="fields">
            <div className="field">
              <input id="fName" name="name" type="text" autoComplete="name" placeholder=" " />
              <label htmlFor="fName">Your name</label>
            </div>
            <div className="field">
              <input id="fCompany" name="company" type="text" autoComplete="organization" placeholder=" " />
              <label htmlFor="fCompany">Company</label>
            </div>
            <div className="field full">
              <textarea id="fMsg" name="message" rows={3} placeholder=" " />
              <label htmlFor="fMsg">Tell us about your project</label>
            </div>
          </div>
          <div className="brief-actions">
            <ButtonLink
              id="waSend"
              href={whatsappUrl()}
              target="_blank"
              rel="noopener"
              arrow
              hoverLabel="Opens WhatsApp"
              data-track="brief_whatsapp"
            >
              Send on WhatsApp
            </ButtonLink>
            <ButtonLink
              id="mailSend"
              href={mailtoUrl("New project inquiry")}
              variant="ghost"
              hoverLabel={site.contact.email}
              data-track="brief_email"
            >
              Send by email
            </ButtonLink>
          </div>
          <p className="brief-hint">
            Your brief is written into the message for you. For inquiries you can also email{" "}
            <a href={mailtoUrl("New project inquiry")}>{site.contact.email}</a>.
          </p>
        </form>

        <div className="direct" data-reveal>
          <DirectRow href={telUrl} label="Call" value={site.contact.phoneDisplay} />
          <DirectRow href={whatsappUrl()} label="WhatsApp" value={site.contact.phoneDisplay} external />
          <DirectRow href={mailtoUrl("New project inquiry")} label="Inquiries" value={site.contact.email} />
          <address className="direct-row">
            <span>
              <small>Studio</small>
              <strong>
                {site.address.locality}, {site.address.countryName}
              </strong>
            </span>
          </address>
          <div className="direct-foot">
            <span className="live">{site.status}</span>
            <span id="clock">Abu Dhabi --:--</span>
          </div>
        </div>
      </div>
    </section>
  );
}
