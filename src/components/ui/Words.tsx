import { Fragment, type CSSProperties } from "react";

/** Splits text into words so CSS can stagger a reveal (`data-reveal="words"` on the parent). */
export function Words({ text, start = 0, className = "" }: { text: string; start?: number; className?: string }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <Fragment key={`${w}-${i}`}>
          <span className={`w ${className}`} style={{ "--i": start + i } as CSSProperties}>
            {w}
          </span>{" "}
        </Fragment>
      ))}
    </>
  );
}
