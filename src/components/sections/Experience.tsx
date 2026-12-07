import type { CSSProperties } from "react";
import { experiences } from "@/content/experience";
import { SectionTitle } from "@/components/ui/SectionTitle";

const work = experiences.filter((e) => e.kind === "work");
const leadership = experiences.filter((e) => e.kind === "leadership");
const education = experiences.filter((e) => e.kind === "education");

export function ExperienceSection() {
  return (
    <section id="experience" aria-labelledby="exp-title" className="bg-paper">
      <div className="container-x section-y">
        <SectionTitle eyebrow="Experience" lead="Where I've" accent="worked." id="exp-title" />

        {/* Work: cards stack on top of each other while scrolling */}
        <div className="space-y-6 pb-6">
          {work.map((e, i) => (
            <article
              key={e.id}
              style={{ top: `${92 + i * 22}px` } as CSSProperties}
              className="sticky rounded-[2rem] border border-line bg-white p-6 shadow-[0_30px_70px_-40px_rgba(20,60,160,0.45)] sm:p-9"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <p className="eyebrow">
                  {e.period} · {e.location}
                </p>
                <span className="font-display text-3xl italic text-brand/30 sm:text-5xl">0{i + 1}</span>
              </div>
              <h3 className="mt-3 font-display text-3xl leading-tight sm:text-4xl">{e.role}</h3>
              <p className="text-brand">{e.org}</p>
              <ul className="mt-4 grid gap-2 text-sm leading-relaxed text-ink/80 sm:text-[0.95rem] lg:grid-cols-2 lg:gap-x-8">
                {e.points.map((p) => (
                  <li key={p} className="flex gap-2.5">
                    <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                    {p}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <h3 className="eyebrow mb-4" data-reveal>
              Leadership and teaching
            </h3>
            <ol className="divide-y divide-line border-y border-line">
              {leadership.map((e) => (
                <li key={e.id} data-reveal className="grid gap-1 py-4 sm:grid-cols-[11rem_1fr] sm:gap-6">
                  <p className="text-sm text-mute">{e.period}</p>
                  <div>
                    <h4 className="font-medium">{e.role}</h4>
                    <p className="text-sm text-mute">{e.org}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <h3 className="eyebrow mb-4" data-reveal>
              Education
            </h3>
            <ol className="space-y-3">
              {education.map((e) => (
                <li key={e.id} data-reveal className="rounded-2xl border border-line bg-cream/60 p-5">
                  <p className="text-sm text-mute">{e.period}</p>
                  <h4 className="mt-1 font-medium">{e.org}</h4>
                  <p className="text-sm text-mute">{e.role}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
