import { hudNav } from "@/content/navigation";
import { site } from "@/config/site";
import { whatsappUrl, DEFAULT_WHATSAPP_MESSAGE } from "@/lib/contact";
import { WhatsAppIcon } from "@/components/ui/Icons";

/** Fixed full-screen canvas for the WebGL scene. */
export function GlCanvas() {
  return <canvas id="gl" aria-hidden="true" />;
}

/** Custom cursor (only shown on precise pointers, enabled by the experience layer). */
export function Cursor() {
  return (
    <div className="cursor" aria-hidden="true">
      <div className="c-ring">
        <span className="c-label" />
      </div>
      <div className="c-dot" />
    </div>
  );
}

/** Intro loader. Only visible when JavaScript is running (see `.js` in base.css). */
export function Loader() {
  return (
    <div id="loader" aria-hidden="true">
      <div className="ld-row">
        <span>{site.legalName}</span>
        <span>Abu Dhabi, UAE</span>
      </div>
      <div className="ld-mid">
        <span className="ld-num">
          <span id="ldNum">000</span>
        </span>
        <span className="ld-word">Loading cool stuff...</span>
      </div>
      <div>
        <div className="ld-bar">
          <i id="ldBar" />
        </div>
        <div className="ld-row">
          <span>24.4539° N · 54.3773° E</span>
          <span>{site.tagline}</span>
        </div>
      </div>
    </div>
  );
}

/** Distance-to-impact readout and section indicator (home page). */
export function Hud() {
  return (
    <div className="hud" aria-hidden="true">
      {/* <div className="hud-l">
        <span>
          <i className="dot" />
          Distance to impact
        </span>
        <b id="hudDist">384,400 km</b>
        <i className="sep" />
        <span>Velocity</span>
        <b id="hudVel">11.2 km/s</b>
      </div> */}
      <div className="hud-r">
        {hudNav.map((item) => (
          <a key={item.scene} href={item.href} data-hud={item.scene} data-scroll tabIndex={-1}>
            <span>{item.label}</span>
            <i />
          </a>
        ))}
      </div>
    </div>
  );
}

/** Floating WhatsApp call-to-action, bottom-right on every page. */
export function WhatsAppFloat() {
  return (
    <a
      className="wa-float magnetic"
      id="waFloat"
      href={whatsappUrl(DEFAULT_WHATSAPP_MESSAGE)}
      target="_blank"
      rel="noopener"
      aria-label="Chat with Asteroid on WhatsApp"
      data-track="whatsapp_float"
    >
      <span className="wa-label">
        <b>Chat on WhatsApp</b>
        <small>{site.contact.phoneDisplay}</small>
      </span>
      <span className="wa-ic" aria-hidden="true">
        <WhatsAppIcon />
        <span className="wa-dot" />
      </span>
    </a>
  );
}
