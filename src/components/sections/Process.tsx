import { processPhases } from "@/content/home";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SplitHeading } from "@/components/ui/SplitText";

export function Process() {
  return (
    <section className="process" id="process" data-scene="process" aria-labelledby="process-title">
      <div className="process-pin">
        <div className="process-head">
          <div>
            <SectionLabel number="03">Process</SectionLabel>
            <h2 className="h2" id="process-title" data-split>
              <SplitHeading heading={{ lead: "From first call", em: "to impact" }} breakBeforeEm />
            </h2>
          </div>
          <p data-reveal>
            Four phases with dates you can plan around. You always know where your project is and what happens
            next.
          </p>
        </div>

        <ol className="process-track" id="processTrack">
          {processPhases.map((phase) => (
            <li className="phase" key={phase.number}>
              <div className="ph-top">
                <b>Phase {phase.number}</b>
                <span>{phase.timing}</span>
              </div>
              <span className="ph-big" aria-hidden="true">
                {phase.number}
              </span>
              <h3>{phase.name}</h3>
              <p>{phase.description}</p>
              <ul>
                {phase.deliverables.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <div className="process-progress" aria-hidden="true">
          <i id="procBar" />
        </div>
      </div>
    </section>
  );
}
