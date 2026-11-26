import { Fragment } from "react";
import type { Heading } from "@/content/types";

/**
 * Server-rendered text splitting for reveal animations.
 * Words are wrapped in spans on the server, so the HTML stays crawlable and readable
 * and the client never has to mutate React-owned DOM.
 */

function Words({ text }: { text: string }) {
  const words = text.trim().split(/\s+/).filter(Boolean);
  return (
    <>
      {words.map((word, i) => (
        <Fragment key={i}>
          {i > 0 && " "}
          <span className="w">
            <span className="wi">{word}</span>
          </span>
        </Fragment>
      ))}
    </>
  );
}

/** Renders a Heading ({ lead, em, after }) as split words. Use inside an h1/h2 with data-split. */
export function SplitHeading({
  heading,
  breakBeforeEm = false,
}: {
  heading: Heading;
  breakBeforeEm?: boolean;
}) {
  return (
    <>
      <Words text={heading.lead} />
      {heading.em && (
        <>
          {breakBeforeEm ? <br /> : " "}
          <em>
            <Words text={heading.em} />
          </em>
        </>
      )}
      {heading.after && (
        <>
          {" "}
          <Words text={heading.after} />
        </>
      )}
    </>
  );
}

/** Character-level split for the hero display line. Hidden from assistive tech; parent carries the label. */
export function SplitChars({ text }: { text: string }) {
  return (
    <>
      {Array.from(text).map((char, i) => (
        <span className="ch" key={i}>
          {char}
        </span>
      ))}
    </>
  );
}
