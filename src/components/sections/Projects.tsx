"use client";

import { useState } from "react";
import { projects } from "@/content/projects";
import type { ProjectCategory } from "@/lib/types";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { SectionTitle } from "@/components/ui/SectionTitle";

type Filter = "all" | ProjectCategory;

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "web", label: "Web" },
  { id: "ai", label: "AI" },
  { id: "robotics", label: "Robotics and IoT" },
];

export function Projects() {
  const [active, setActive] = useState<Filter>("all");
  const shown = active === "all" ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="projects" aria-labelledby="projects-title" className="bg-paper">
      <div className="container-x section-y">
        <SectionTitle eyebrow="Selected work" lead="Projects I've" accent="shipped." id="projects-title" />

        <div role="group" aria-label="Filter projects" className="mb-10 flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={active === f.id}
              onClick={() => setActive(f.id)}
              className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                active === f.id ? "border-ink bg-ink text-paper" : "border-line bg-cream hover:border-ink"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((p, i) => (
            <li key={`${active}-${p.id}`} className="pop-in" style={{ "--i": i % 9 } as React.CSSProperties}>
              <ProjectCard project={p} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
