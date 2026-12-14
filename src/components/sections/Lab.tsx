import Image from "next/image";
import { labProjects } from "@/content/home";
import type { LabProject } from "@/content/types";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SplitHeading } from "@/components/ui/SplitText";

/**
 * Work section: one project per screen, full width.
 * On wide screens the projects stack as you scroll, and hovering a project scrolls its screenshot
 * inside a browser frame (behaviour in experience/modules/work.ts). Content: content/home.ts → labProjects.
 */
export function Lab() {
  const total = String(labProjects.length).padStart(2, "0");
  return (
    <section className="work" id="lab" data-scene="lab" aria-labelledby="lab-title">
      <div className="sec-head">
        <div>
          <SectionLabel number="04">Our Work</SectionLabel>
          <h2 className="h2" id="lab-title" data-split>
            <SplitHeading heading={{ lead: "Recent projects shipped by", em: "Asteroid" }} />
          </h2>
        </div>
        <p data-reveal>
          Live launches and design concepts across automotive, events, fintech and Web3. Open any project to
          explore it.
        </p>
      </div>

      <ol className="work-list">
        {labProjects.map((project, i) => (
          <WorkItem
            key={project.name}
            project={project}
            index={String(i + 1).padStart(2, "0")}
            total={total}
          />
        ))}
      </ol>
    </section>
  );
}

function WorkItem({ project, index, total }: { project: LabProject; index: string; total: string }) {
  const host = new URL(project.url).host;
  const isLive = project.status === "Live";
  return (
    <li className="work-item">
      <a
        className="work-link"
        href={project.url}
        target="_blank"
        rel="noopener"
        data-cursor="View live"
        data-track={`work_${host}`}
        aria-label={`${project.name}: ${project.kind}, ${project.status.toLowerCase()}. Opens the live site in a new tab`}
      >
        <div className="work-inner">
          <div className="work-top">
            <span className="work-n">
              {index}
              <i>/{total}</i>
            </span>
            <h3 className="work-title">{project.name}</h3>
            <span className="work-meta">
              {project.sector} · {project.kind}
              <b className={`work-status ${isLive ? "is-live" : ""}`}>{project.status}</b>
            </span>
          </div>

          <div className="work-cover">
            <div className="work-bar" aria-hidden="true">
              <i />
              <i />
              <i />
              <span>{host}</span>
            </div>
            <div className="work-shot">
              <Image
                src={project.image.src}
                alt={`Homepage of the ${project.name} website`}
                width={project.image.width}
                height={project.image.height}
                sizes="(max-width: 899px) 100vw, 92vw"
                quality={80}
              />
            </div>
          </div>

          <div className="work-foot">
            <p>{project.description}</p>
            <span className="work-cta">
              Visit live site
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7 17L17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            </span>
          </div>
        </div>
      </a>
    </li>
  );
}
