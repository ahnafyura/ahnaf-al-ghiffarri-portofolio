import { Fragment } from "react";
import { profile } from "@/content/profile";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Counter } from "@/components/ui/Counter";

const HIGHLIGHTS = [
  "Institut Teknologi Sepuluh Nopember (ITS)",
  "Artificial Intelligence",
  "autonomous robotics",
  "full stack web development",
  "Computer Vision perception systems",
  "real-time monitoring dashboards",
  "public-sector web applications",
];

function highlight(text: string) {
  const re = new RegExp(`(${HIGHLIGHTS.map((h) => h.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "g");
  return text.split(re).map((part, i) =>
    HIGHLIGHTS.includes(part) ? (
      <mark key={i} className="hl">
        {part}
      </mark>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="container-x pb-10 pt-6 sm:pt-10">
      <SectionTitle
        n="01"
        eyebrow="About"
        lead="Computer Engineering,"
        accent="applied."
        id="about-title"
        align="center"
      />

      <p
        data-reveal
        lang="en"
        className="mx-auto max-w-3xl text-justify text-lg leading-[1.75] text-ink/85 [hyphens:auto] sm:text-xl sm:leading-[1.75]"
      >
        {highlight(profile.summary)}
      </p>

      <dl className="mx-auto mt-12 grid max-w-3xl grid-cols-3 gap-3 sm:gap-5">
        {profile.stats.map((s, i) => (
          <div
            key={s.label}
            data-reveal
            style={{ "--d": `${i * 120}ms` } as React.CSSProperties}
            className="rounded-3xl border border-line bg-paper/80 p-4 text-center sm:p-6"
          >
            <dd className="font-display text-4xl italic aurora-text sm:text-6xl">
              <Counter value={s.value} prefix={s.prefix} suffix={s.suffix} />
            </dd>
            <dt className="mt-1 text-xs text-mute sm:text-sm">{s.label}</dt>
          </div>
        ))}
      </dl>
    </section>
  );
}
