import { labProjects } from "@/content/home";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SplitHeading } from "@/components/ui/SplitText";
import { ArrowIcon } from "@/components/ui/Icons";

export function Lab() {
  return (
    <section className="lab" id="lab" data-scene="lab" aria-labelledby="lab-title">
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

      <ul className="lab-grid">
        {labProjects.map((project) => (
          <li key={project.name} data-reveal>
            <a
              className="lab-card"
              href={project.url}
              target="_blank"
              rel="noopener"
              data-cursor="Visit"
              data-track={`lab_${project.art}`}
              aria-label={`${project.name}: ${project.kind}, ${project.status.toLowerCase()} (opens in a new tab)`}
            >
              <div className="lab-art">
                <canvas data-art={project.art} aria-hidden="true" />
                <span className="tag">{project.sector}</span>
                <span className={`yr ${project.status === "Live" ? "is-live" : ""}`}>{project.status}</span>
              </div>
              <div className="lab-info">
                <h3>{project.name}</h3>
                <span>
                  {project.kind}
                  <ArrowIcon className="lab-go" />
                </span>
              </div>
              <p>{project.description}</p>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
