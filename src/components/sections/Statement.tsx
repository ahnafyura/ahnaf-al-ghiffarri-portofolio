import type { CSSProperties } from "react";

const TEXT = "I teach machines to see and move, then build the products that carry them to real people.";
const ACCENT = new Set(["see", "move,", "products", "real"]);

/** Scroll-linked statement: every word fills in as the section scrolls through the viewport. */
export function Statement() {
  return (
    <section aria-label="Statement" className="container-x py-24 sm:py-36">
      <p className="mx-auto max-w-5xl text-center font-display text-4xl leading-[1.12] sm:text-6xl lg:text-7xl">
        {TEXT.split(" ").map((w, i) => (
          <span key={`${w}-${i}`}>
            <span className={`statement-word ${ACCENT.has(w) ? "accent italic" : ""}`} style={{ "--i": i } as CSSProperties}>
              {w}
            </span>{" "}
          </span>
        ))}
      </p>
    </section>
  );
}
