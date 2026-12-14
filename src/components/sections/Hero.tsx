import { hero } from "@/content/home";
import { ButtonLink } from "@/components/ui/Button";
import { SpeakerIcon } from "@/components/ui/Icons";
import { SplitChars } from "@/components/ui/SplitText";

export function Hero() {
  const { display } = hero;
  return (
    <section className="hero" id="top" data-scene="hero" aria-labelledby="hero-title">
      <div className="hero-meta">
        {/* Keyword-bearing H1, styled as an eyebrow. The large line below is the visual headline. */}
        <h1 className="eyebrow" id="hero-title">
          {hero.h1}
        </h1>
      </div>

      <p className="hero-title" aria-label={`${display.first} ${display.second} ${display.em}`}>
        <span className="line" aria-hidden="true">
          <SplitChars text={display.first} />
        </span>
        <span className="line" aria-hidden="true">
          <SplitChars text={display.second} />{" "}
          <em>
            <SplitChars text={display.em} />
          </em>
        </span>
      </p>

      <div className="hero-foot">
        <p className="hero-lede" data-hero-fade>
          {hero.lede}
        </p>
        {/* <div className="hero-ctas" data-hero-fade>
          <ButtonLink href="/#contact" arrow data-scroll>
            Start a project
          </ButtonLink>
          <ButtonLink href="/#pricing" variant="ghost" hoverLabel="See pricing" data-scroll>
            From AED 10,000
          </ButtonLink>
        </div> */}
      </div>

      {/* <button className="sound-hint" id="soundHint" type="button" data-hero-fade>
        <span className="ring" aria-hidden="true">
          <SpeakerIcon />
        </span>
        {hero.soundHint}
      </button> */}

      <div className="scroll-cue" aria-hidden="true">
        <span>Scroll to explore studio</span>
        <i />
      </div>
    </section>
  );
}
