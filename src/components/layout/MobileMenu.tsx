import { primaryNav } from "@/content/navigation";
import { site } from "@/config/site";

export function MobileMenu() {
  return (
    <div className="mmenu" id="mmenu" aria-hidden="true">
      {primaryNav.map((item, i) => (
        <a key={item.id} href={item.href} data-scroll tabIndex={-1}>
          <small>{String(i + 1).padStart(2, "0")}</small>
          {item.label}
        </a>
      ))}
      <div className="mmenu-foot">
        <span>{site.contact.email}</span>
        <span>{site.contact.phoneDisplay}</span>
        <span>
          {site.address.locality}, {site.address.countryCode === "AE" ? "UAE" : site.address.countryName}
        </span>
      </div>
    </div>
  );
}
