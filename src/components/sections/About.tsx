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
    <section id="about" aria-labelledby="about-title" className="container-x section-y">
      <SectionTitle eyebrow="About" lead="Computer Engineering," accent="applied." id="about-title" />

      <div className="grid items-start gap-10 lg:grid-cols-[1.4fr_1fr]">
        <p data-reveal className="text-xl leading-[1.7] text-ink/85 sm:text-2xl sm:leading-[1.65]">
          {highlight(profile.summary)}
        </p>

        <dl className="grid grid-cols-3 gap-3 lg:grid-cols-1">
          {profile.stats.map((s, i) => (
            <div
              key={s.label}
              data-reveal
              style={{ "--d": `${i * 120}ms` } as React.CSSProperties}
              className="rounded-3xl border border-line bg-paper p-4 sm:p-6"
            >
              <dd className="font-display text-4xl italic aurora-text sm:text-6xl">
                <Counter value={s.value} prefix={s.prefix} suffix={s.suffix} />
              </dd>
              <dt className="mt-1 text-xs text-mute sm:text-sm">{s.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
