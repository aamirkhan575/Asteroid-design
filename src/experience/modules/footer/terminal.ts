import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Runtime } from "../../core/runtime";
import { qs, qsa } from "../../core/dom";
import { site } from "@/config/site";
import { plans, services } from "@/content/home";
import { DEFAULT_WHATSAPP_MESSAGE, mailtoUrl, telUrl, whatsappUrl } from "@/lib/contact";
import { abuDhabiTime } from "../clock";

type Line = [html: string, tone?: "ok" | "warn" | "dim" | "you" | ""];

const escapeHtml = (text: string) =>
  text.replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] ?? c,
  );

/** Footer terminal with a small command set. All output is built from site config and content. */
export function initTerminal(rt: Runtime): void {
  const out = qs("#termOut");
  const form = qs<HTMLFormElement>("#termForm");
  const input = qs<HTMLInputElement>("#termIn");
  if (!out || !form || !input) return;
  const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

  const print = (html: string, tone: Line[1] = "") => {
    const line = document.createElement("div");
    line.className = `tl ${tone}`;
    line.innerHTML = html;
    out.appendChild(line);
    out.scrollTop = out.scrollHeight;
  };
  const sequence = async (lines: Line[], gap = 120) => {
    for (const [html, tone] of lines) {
      if (rt.life.disposed) return;
      print(html, tone);
      await wait(gap);
    }
  };

  const commands: Record<string, () => void | Promise<void>> = {
    help: () =>
      sequence(
        [
          ["Available commands:", "dim"],
          ["  whatsapp  email  call   open a channel"],
          ["  pricing   services  process"],
          ["  impact    strike the asteroid"],
          ["  sound     toggle the soundtrack"],
          ["  time      local time in Abu Dhabi"],
          ["  clear"],
        ],
        40,
      ),
    whatsapp: () =>
      sequence(
        [
          ["Opening secure channel...", "dim"],
          [
            `Ready: <a href="${whatsappUrl(DEFAULT_WHATSAPP_MESSAGE)}" target="_blank" rel="noopener" data-track="terminal_whatsapp">wa.me/${site.contact.whatsapp}</a>`,
            "ok",
          ],
        ],
        260,
      ),
    email: () =>
      print(
        `Inquiries: <a href="${mailtoUrl("New project inquiry")}" data-track="terminal_email">${site.contact.email}</a>`,
        "ok",
      ),
    call: () =>
      print(`Voice: <a href="${telUrl}" data-track="terminal_call">${site.contact.phoneDisplay}</a>`, "ok"),
    pricing: () =>
      sequence(
        [
          ["Fixed-price packages, AED, excl. 5% VAT", "dim"],
          ...plans.map<Line>((p) => [
            `  ${p.name.padEnd(8)} ${p.price.toLocaleString("en-US").padStart(6)}   ${p.timeline.replace("Live in ", "")}`,
            p.variant === "hot" ? "warn" : "",
          ]),
          [`Jump to <a href="/#pricing" data-jump="#pricing">pricing</a>`, "ok"],
        ],
        90,
      ),
    services: () =>
      sequence(
        services.map<Line>((s) => [`  ${s.number} ${s.title}`]),
        60,
      ),
    process: () =>
      sequence(
        [
          ["Survey → Trajectory → Entry → Impact", "ok"],
          ["3 to 10 weeks from first workshop to launch.", "dim"],
        ],
        90,
      ),
    time: () => print(`Abu Dhabi ${abuDhabiTime.format(new Date())} GST`, "ok"),
    sound: async () => {
      await rt.sound.toggle();
      print(`Soundtrack ${rt.sound.on ? "online" : "muted"}`, rt.sound.on ? "ok" : "dim");
    },
    clear: () => {
      out.innerHTML = "";
    },
    impact: async () => {
      if (!rt.gl) return print("WebGL offline on this device.", "warn");
      for (const n of ["T-3", "T-2", "T-1"]) {
        print(n, "warn");
        rt.sound.tick();
        await wait(520);
      }
      rt.gl?.impact();
      print("Impact confirmed. Now imagine that on your website.", "ok");
    },
    hello: () => print("Hello. Type <b>whatsapp</b> and let's talk.", "ok"),
    sudo: () => print("Permission granted only to clients with a brief.", "warn"),
  };
  commands.hi = commands.hello;
  commands.launch = commands.impact;
  commands.contact = commands.whatsapp;
  commands.ls = commands.help;

  let running = false;
  const run = async (raw: string) => {
    const name = raw.trim().toLowerCase().split(/\s+/)[0];
    if (!name || running) return;
    running = true;
    print(escapeHtml(raw.trim()), "you");
    const command = commands[name];
    if (command) await command();
    else print(`command not found: ${escapeHtml(name)}. Type help.`, "warn");
    running = false;
  };

  rt.life.on(form, "submit", (e) => {
    e.preventDefault();
    const value = input.value;
    input.value = "";
    void run(value);
  });
  qsa<HTMLButtonElement>("[data-cmd]").forEach((button) =>
    rt.life.on(button, "click", () => void run(button.dataset.cmd ?? "")),
  );
  rt.life.on<MouseEvent>(out, "click", (e) => {
    const link = e.target instanceof Element ? e.target.closest<HTMLAnchorElement>("[data-jump]") : null;
    if (!link || !qs(link.dataset.jump ?? "")) return;
    e.preventDefault();
    gsap.to(window, {
      scrollTo: { y: link.dataset.jump, autoKill: false },
      duration: 1.8,
      ease: "power3.inOut",
    });
  });

  ScrollTrigger.create({
    trigger: "#mission",
    start: "top 75%",
    once: true,
    onEnter: () =>
      void sequence(
        [
          ["> booting mission control", "dim"],
          ["> uplink ............. online", "ok"],
          [`> base ............... ${site.address.locality}, UAE`],
          ["> coverage ........... UAE · KSA · QA · KW · BH · OM"],
          [`> status ............. ${site.status.toLowerCase()}`, "ok"],
          ["Type help, or tap a command below.", "dim"],
        ],
        260,
      ),
  });
}
