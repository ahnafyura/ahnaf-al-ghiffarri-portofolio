import type { CSSProperties } from "react";
import { skills } from "@/content/awards";
import { SectionTitle } from "@/components/ui/SectionTitle";

/** One slim auto-scrolling bar per category; pauses on hover. */
export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="container-x pb-20 sm:pb-28">
      <SectionTitle eyebrow="Toolbox" lead="Tools I reach" accent="for." id="skills-title" />

      <div className="space-y-3">
        {skills.map((g, idx) => (
          <div
            key={g.label}
            data-reveal
            style={{ "--d": `${idx * 90}ms` } as CSSProperties}
            className="marquee-pause flex items-center overflow-hidden rounded-full border border-line bg-paper p-1.5"
          >
            <h3 className="z-10 shrink-0 rounded-full bg-ink px-4 py-2.5 text-[0.62rem] font-medium uppercase tracking-[0.16em] text-paper sm:px-6 sm:text-xs">
              {g.label}
            </h3>
            <div className="relative min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_7%,#000_93%,transparent)]">
              <ul
                className={`marquee ${idx % 2 ? "reverse" : ""}`}
                style={{ "--dur": `${26 + idx * 5}s` } as CSSProperties}
              >
                {[...g.items, ...g.items].map((item, i) => (
                  <li
                    key={`${item}-${i}`}
                    aria-hidden={i >= g.items.length || undefined}
                    className="mx-1.5 shrink-0 rounded-full bg-cream px-4 py-2 text-sm font-medium text-ink"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
