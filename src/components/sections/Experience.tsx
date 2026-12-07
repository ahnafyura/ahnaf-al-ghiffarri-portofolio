import { experiences } from "@/content/experience";
import { SectionTitle } from "@/components/ui/SectionTitle";

const groups = [
  { kind: "work", title: "Work" },
  { kind: "leadership", title: "Leadership and teaching" },
  { kind: "education", title: "Education" },
] as const;

export function ExperienceSection() {
  return (
    <section id="experience" aria-labelledby="exp-title" className="bg-paper">
      <div className="container-x section-y">
        <SectionTitle eyebrow="Experience" id="exp-title">
          Where I&apos;ve <span className="italic aurora-text">worked.</span>
        </SectionTitle>

        <div className="space-y-14">
          {groups.map(({ kind, title }) => (
            <div key={kind}>
              <h3 className="eyebrow mb-4">{title}</h3>
              <ol className="divide-y divide-line border-y border-line">
                {experiences
                  .filter((e) => e.kind === kind)
                  .map((e) => (
                    <li key={e.id} className="grid gap-3 py-6 md:grid-cols-[14rem_1fr]">
                      <p className="text-sm text-mute">
                        {e.period}
                        <br />
                        {e.location}
                      </p>
                      <div>
                        <h4 className="text-lg font-medium">{e.role}</h4>
                        <p className="text-mute">{e.org}</p>
                        {e.points.length > 0 && (
                          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-ink/80">
                            {e.points.map((p) => (
                              <li key={p}>{p}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </li>
                  ))}
              </ol>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
