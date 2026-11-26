import { site } from "@/config/site";
import { landingPages } from "@/content/landing-pages";
import { markets } from "@/content/markets";
import { mailtoUrl, telUrl, whatsappUrl } from "@/lib/contact";
import { SplitHeading } from "@/components/ui/SplitText";
import { ArrowIcon } from "@/components/ui/Icons";

/**
 * "Mission control" footer: uplink (contact), a working terminal, a GCC coverage radar,
 * a particle wordmark and live telemetry. Behaviour lives in experience/modules/footer/*.
 */
export function SiteFooter() {
  const cityList = markets.map((m) => m.name).join(", ");
  return (
    <footer className="footer" id="mission">
      <div className="ft-head">
        <div>
          <span className="label">Mission control</span>
          <p className="h2" data-split>
            <SplitHeading heading={{ lead: "Open a", em: "channel" }} />
          </p>
        </div>
        <div className="ft-status">
          <span className="nominal">All systems nominal</span>
          <span>
            Session <b id="ftSession">00:00:00</b> · Render <b id="ftFps">60</b> fps
          </span>
          <span>
            Abu Dhabi <b id="ftClock">--:--:--</b> GST
          </span>
        </div>
      </div>

      <div className="ft-console">
        <div className="panel" data-reveal>
          <div className="p-bar">
            <span>
              <b>01</b> Uplink
            </span>
            <span className="leds" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          </div>
          <div className="uplink">
            <Channel
              href={whatsappUrl()}
              label="WhatsApp"
              value={site.contact.phoneDisplay}
              external
              track="footer_whatsapp"
            />
            <Channel href={telUrl} label="Voice" value={site.contact.phoneDisplay} track="footer_call" />
            <Channel
              href={mailtoUrl("New project inquiry")}
              label="Inquiries"
              value={site.contact.email}
              track="footer_email"
            />
            <Channel label="Base" value={`${site.address.locality}, UAE`} />
            <Channel label="Coordinates" value="24.4539° N · 54.3773° E" signal={false} />
          </div>
        </div>

        <div className="panel" data-reveal>
          <div className="p-bar">
            <span>
              <b>02</b> Terminal
            </span>
            <span>asteroid-os v2.6</span>
          </div>
          <div className="term">
            <div
              className="term-out"
              id="termOut"
              role="log"
              aria-live="polite"
              aria-label="Terminal output"
            />
            <form className="term-in" id="termForm" autoComplete="off">
              <label htmlFor="termIn">
                asteroid<span>@abudhabi:~$</span>
              </label>
              <input id="termIn" type="text" spellCheck={false} placeholder="type help" />
            </form>
            <div className="cmds" aria-label="Quick commands">
              {["help", "whatsapp", "pricing", "impact", "sound"].map((cmd) => (
                <button type="button" data-cmd={cmd} key={cmd}>
                  {cmd}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="panel" data-reveal>
          <div className="p-bar">
            <span>
              <b>03</b> GCC coverage
            </span>
            <span id="radarPing">Scanning</span>
          </div>
          <div className="radar-wrap">
            <canvas
              id="radar"
              role="img"
              aria-label={`Radar of the GCC cities we work with, plotted by real distance and bearing from our Abu Dhabi studio: ${cityList}.`}
            />
          </div>
          <div className="radar-legend">
            <span>
              <b>●</b> Studio
            </span>
            <span>Range 1,600 km</span>
          </div>
        </div>
      </div>

      <nav className="ft-links" aria-label="Website design services">
        <span className="label">Explore</span>
        <ul>
          {landingPages.map((page) => (
            <li key={page.slug}>
              <a href={`/${page.slug}`}>{page.breadcrumb}</a>
            </li>
          ))}
          <li>
            <a href="/#pricing">Website design prices</a>
          </li>
        </ul>
      </nav>

      <div className="ft-mark">
        <div className="ft-mark-meta" aria-hidden="true">
          <span>Move your cursor through the signal</span>
          <span>Est. Abu Dhabi</span>
        </div>
        <canvas id="wmCanvas" aria-hidden="true" />
        <span className="sr">{site.legalName}</span>
      </div>

      <div className="ft-bar">
        <span>
          © {new Date().getFullYear()} {site.legalName}
        </span>
        <div className="telemetry" aria-hidden="true">
          <span>
          We build<b> Premium </b>Websites 
          </span>
        </div>
        <nav aria-label="Footer">
          <a href="/#top" className="to-top" data-scroll>
            Move to Top
            <ArrowIcon className="" />
          </a>
        </nav>
      </div>
    </footer>
  );
}

function Channel({
  href,
  label,
  value,
  external,
  signal = true,
  track,
}: {
  href?: string;
  label: string;
  value: string;
  external?: boolean;
  signal?: boolean;
  track?: string;
}) {
  const content = (
    <>
      <small>{label}</small>
      <strong>{value}</strong>
      {signal && (
        <span className="sig" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </span>
      )}
    </>
  );
  if (!href) return <div className="chan">{content}</div>;
  return (
    <a
      className="chan"
      href={href}
      data-track={track}
      {...(external ? { target: "_blank", rel: "noopener" } : {})}
    >
      {content}
    </a>
  );
}
