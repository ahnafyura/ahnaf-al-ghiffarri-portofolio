import Link from "next/link";
import { featuredProjects, projects } from "@/content/projects";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { SectionTitle } from "@/components/ui/SectionTitle";

/** Home page: the six top projects, with a link to the full browsable list. */
export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title">
      <div className="container-x section-y">
        <SectionTitle n="03" eyebrow="Selected work" lead="Top projects I've" accent="shipped." id="projects-title" />

        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((p, i) => (
            <li key={p.id} data-reveal style={{ "--d": `${(i % 3) * 90}ms` } as React.CSSProperties}>
              <ProjectCard project={p} />
            </li>
          ))}
        </ul>

        <div className="mt-12 flex justify-center">
          <Link href="/projects" className="btn-brand">
            View all {projects.length} projects <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
