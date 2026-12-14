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
      
      <div className="ft-mark">
        {/* <div className="ft-mark-meta" aria-hidden="true">
          <span>Move your cursor through the signal</span>
          <span>Est. Abu Dhabi</span>
        </div> */}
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
