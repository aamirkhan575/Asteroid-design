import { primaryNav } from "@/content/navigation";
import { ButtonLink } from "@/components/ui/Button";
import { LogoMark } from "@/components/ui/Icons";
import { site } from "@/config/site";

export function SiteHeader() {
  return (
    <header className="nav" id="nav">
      <a className="brand" href="/" aria-label={`${site.legalName}, home`} data-scroll>
        <LogoMark />
        <span>{site.name}</span>
      </a>

      <nav className="nav-links" aria-label="Main">
        {primaryNav.map((item) => (
          <a key={item.id} href={item.href} data-scroll data-nav={item.id}>
            {item.label}
          </a>
        ))}
      </nav>

      <div className="nav-right">
        <button className="sound" id="soundBtn" type="button" aria-pressed="false">
          <span className="bars" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
            <i />
          </span>
          <span className="sound-label">Sound off</span>
        </button>
        <ButtonLink href="/#contact" size="sm" data-scroll>
          Start a project
        </ButtonLink>
        <button className="menu-btn" id="menuBtn" type="button" aria-expanded="false" aria-controls="mmenu">
          Menu
        </button>
      </div>
    </header>
  );
}
