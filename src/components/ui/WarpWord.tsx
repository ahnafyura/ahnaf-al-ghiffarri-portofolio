const STRIPS = 14; // must match STRIPS in crates/hero-fx/src/lib.rs

/**
 * Italic gradient word cut into horizontal strips. The WASM module offsets each
 * strip sideways for the warp/glitch effect from the first reference.
 * Screen readers get the plain word; the strips are decorative.
 */
export function WarpWord({ word }: { word: string }) {
  return (
    <span className="warp-word italic" data-warp-target>
      <span className="sr-only">{word}</span>
      {/* invisible in-flow copy keeps layout stable */}
      <span aria-hidden className="invisible">
        {word}
      </span>
      {Array.from({ length: STRIPS }, (_, i) => {
        const top = (i / STRIPS) * 100;
        const bottom = 100 - ((i + 1) / STRIPS) * 100;
        return (
          <span
            key={i}
            aria-hidden
            data-strip
            className="warp-strip aurora-text absolute inset-0"
            style={{ clipPath: `inset(${top}% 0 ${bottom}% 0)` }}
          >
            {word}
          </span>
        );
      })}
    </span>
  );
}
