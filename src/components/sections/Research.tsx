"use client";

import { useState } from "react";
import { research } from "@/content/research";
import type { ResearchKind } from "@/lib/types";
import { SectionTitle } from "@/components/ui/SectionTitle";

type Filter = "all" | ResearchKind;

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "paper", label: "Papers" },
  { id: "teaching", label: "Teaching" },
  { id: "tooling", label: "Tooling" },
  { id: "study", label: "Study" },
];

const kindLabel: Record<ResearchKind, string> = {
  paper: "Paper",
  teaching: "Teaching material",
  tooling: "Tooling",
  study: "Study",
};

export function Research() {
  const [active, setActive] = useState<Filter>("all");
  const shown = active === "all" ? research : research.filter((r) => r.kind === active);

  return (
    <section id="research" aria-labelledby="research-title" className="container-x section-y">
      <SectionTitle n="04" eyebrow="Research" lead="Papers and" accent="teaching material." id="research-title" />

      <div role="group" aria-label="Filter research" className="mb-8 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={active === f.id}
            onClick={() => setActive(f.id)}
            className={`rounded-full border px-4 py-2 text-sm transition-colors ${
              active === f.id ? "border-ink bg-ink text-paper" : "border-line bg-paper hover:border-brand"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <ul className="grid gap-4 md:grid-cols-2">
        {shown.map((r, i) => {
          const body = (
            <>
              <div className="flex items-center justify-between gap-3">
                <span className="rounded-full bg-cream px-3 py-1 font-mono text-[0.72rem] text-brand">{kindLabel[r.kind]}</span>
                {r.href && (
                  <span aria-hidden className="text-xl transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    ↗
                  </span>
                )}
              </div>
              <h3 className={`mt-4 font-display leading-tight ${r.highlight ? "text-3xl sm:text-4xl" : "text-2xl"}`}>{r.title}</h3>
              <p className="mt-1 text-sm text-brand">{r.org}</p>
              <p className="mt-3 text-sm leading-relaxed text-ink/80">{r.description}</p>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {r.tags.map((t) => (
                  <li key={t} className="rounded-full border border-line px-2.5 py-0.5 text-xs text-mute">
                    {t}
                  </li>
                ))}
              </ul>
            </>
          );
          const cls = `group block h-full rounded-3xl border border-line bg-paper p-6 transition-shadow hover:shadow-[0_24px_60px_-30px_rgba(20,60,160,0.5)] ${
            r.highlight ? "bg-white" : ""
          }`;
          return (
            <li key={`${active}-${r.id}`} className={`pop-in ${r.highlight ? "md:col-span-2" : ""}`} style={{ "--i": i % 8 } as React.CSSProperties}>
              {r.href ? (
                <a href={r.href} target="_blank" rel="noopener noreferrer" className={cls}>
                  {body}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ) : (
                <div className={cls}>{body}</div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
