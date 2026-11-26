import type { Runtime } from "../core/runtime";
import { qs, qsa } from "../core/dom";
import { site } from "@/config/site";
import { mailtoUrl, whatsappUrl } from "@/lib/contact";

/** Writes the visitor's choices into the WhatsApp and email links of the contact form. */
export function updateBrief(): void {
  const wa = qs<HTMLAnchorElement>("#waSend");
  const mail = qs<HTMLAnchorElement>("#mailSend");
  if (!wa || !mail) return;
  const value = (selector: string) => (qs<HTMLInputElement>(selector)?.value ?? "").trim();
  const type = value('input[name="type"]:checked') || "new website";
  const budget = value('input[name="budget"]:checked');
  const name = value("#fName");
  const company = value("#fCompany");
  const message = value("#fMsg");

  let text = `Hi ${site.name},`;
  if (name) text += ` I'm ${name}`;
  if (company) text += ` from ${company}`;
  if (name || company) text += ".";
  text += ` I'm planning a ${type}${budget ? ` with a budget of ${budget}` : ""}.`;
  if (message) text += `\n\n${message}`;

  wa.href = whatsappUrl(text);
  mail.href = mailtoUrl(`New project: ${type}${company ? ` for ${company}` : ""}`, text);
}

export function prefillBrief(type?: string, budget?: string): void {
  if (type)
    qsa<HTMLInputElement>('input[name="type"]')
      .find((i) => i.value === type)
      ?.click();
  if (budget)
    qsa<HTMLInputElement>('input[name="budget"]')
      .find((i) => i.value === budget)
      ?.click();
  updateBrief();
}

export function initBrief(rt: Runtime): void {
  const form = qs<HTMLFormElement>("#brief");
  if (!form) return;
  rt.life.on(form, "input", updateBrief);
  rt.life.on(form, "change", updateBrief);
  rt.life.on(form, "submit", (e) => e.preventDefault());
  updateBrief();
}
