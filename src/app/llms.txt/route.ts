import { site } from "@/config/site";
import { homeFaqs, labProjects, plans, services } from "@/content/home";
import { landingPages } from "@/content/landing-pages";
import { absoluteUrl, whatsappUrl } from "@/lib/contact";

/**
 * /llms.txt: a plain-text summary for AI assistants and AI search (ChatGPT, Perplexity, Gemini, Claude).
 * Generated from the same content as the site, so it never goes out of date.
 */
export const dynamic = "force-static";

export function GET() {
  const lines = [
    `# ${site.legalName}`,
    "",
    `> ${site.description}`,
    "",
    "## Contact",
    `- Phone and WhatsApp: ${site.contact.phoneDisplay} (${whatsappUrl()})`,
    `- Email for inquiries: ${site.contact.email}`,
    `- Studio: ${site.address.locality}, ${site.address.countryName}`,
    `- Serving: ${site.areaServed.join(", ")}`,
    "",
    "## Services",
    ...services.map((s) => `- ${s.title}: ${s.description}`),
    "",
    "## Pricing (AED, excluding 5% VAT)",
    ...plans.map(
      (p) => `- ${p.name}: AED ${p.price.toLocaleString("en-US")}. ${p.description} ${p.timeline}.`,
    ),
    "",
    "## Work",
    ...labProjects.map(
      (p) => `- [${p.name}](${p.url}): ${p.kind}, ${p.sector} (${p.status}). ${p.description}`,
    ),
    "",
    "## Pages",
    `- [Home](${absoluteUrl("/")}): premium website design studio in Dubai and the UAE`,
    ...landingPages.map((p) => `- [${p.breadcrumb}](${absoluteUrl(`/${p.slug}`)}): ${p.metaDescription}`),
    "",
    "## FAQ",
    ...homeFaqs.flatMap((f) => [`### ${f.question}`, f.answer, ""]),
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
