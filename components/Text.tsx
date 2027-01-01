import { Fragment } from "react";

/** Splits text so each letter can light on its own while words stay whole. */
function Letters({ text, delay }: { text: string; delay?: (letter: number) => number }) {
  let n = 0;
  return text.split(" ").map((word, i) => (
    <Fragment key={i}>
      {i > 0 && " "}
      <span className="w">
        {[...word].map((letter, j) => (
          <span key={j} className="ch" style={delay && { transitionDelay: `${delay(n++)}ms` }}>
            {letter}
          </span>
        ))}
      </span>
    </Fragment>
  ));
}

type Tone = "hi" | "lo";

/** A heading in two tones. With `reveal`, its letters appear in turn when it scrolls into view. */
export function Split({
  as: Tag = "h2",
  lines,
  tones = ["hi", "lo"],
  reveal,
  inline,
}: {
  as?: "h1" | "h2" | "h3" | "span";
  lines: [string, string];
  tones?: [Tone, Tone];
  reveal?: boolean;
  inline?: boolean;
}) {
  const before = [0, lines[0].replaceAll(" ", "").length];
  const line = (i: 0 | 1) => (
    <span className={tones[i]}>
      {reveal ? (
        <Letters text={lines[i]} delay={(n) => Math.min((before[i] + n) * 16, 1500)} />
      ) : (
        lines[i]
      )}
    </span>
  );
  return (
    <Tag className="split" aria-label={reveal ? lines.join(" ") : undefined}>
      {line(0)}
      {inline ? " " : <br />}
      {line(1)}
    </Tag>
  );
}

/** A paragraph that lights up letter by letter as you scroll. */
export const Scrub = ({ children }: { children: string }) => (
  <p className="scrub"><Letters text={children} /></p>
);

export const Label = ({ children }: { children: string }) => (
  <p className="label"><i />{children}</p>
);
