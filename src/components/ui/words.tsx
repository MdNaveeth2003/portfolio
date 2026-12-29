import { Fragment } from "react";

/** Splits a heading so each word can rise on its own. Use inside InView. */
export function Words({ text }: { text: string }) {
  return text.split(" ").map((word, i) => (
    <Fragment key={`${word}-${i}`}>
      {i > 0 && " "}
      <span className="word">
        <span style={{ "--i": i } as React.CSSProperties}>{word}</span>
      </span>
    </Fragment>
  ));
}
