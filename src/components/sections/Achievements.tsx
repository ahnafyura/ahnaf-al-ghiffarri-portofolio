import { awards, certifications } from "@/content/awards";
import { SectionTitle } from "@/components/ui/SectionTitle";

export function Achievements() {
  return (
    <section id="achievements" aria-labelledby="ach-title" className="container-x section-y">
      <SectionTitle n="06" eyebrow="Honours and awards" lead="Recognition," accent="earned." id="ach-title" />

      <ul className="grid gap-3 sm:grid-cols-2">
        {awards.map((a, i) => (
          <li
            key={a.id}
            data-reveal
            style={{ "--d": `${(i % 2) * 90}ms` } as React.CSSProperties}
            className={`rounded-2xl border p-5 ${a.highlight ? "border-transparent bg-aurora" : "border-line bg-paper"}`}
          >
            <p className="text-xs text-ink/60">{a.year}</p>
            <h3 className="mt-1 font-medium">{a.title}</h3>
            <p className="text-sm text-ink/70">{a.issuer}</p>
          </li>
        ))}
      </ul>

      <div className="mt-12">
        <h3 className="eyebrow mb-3">Training and certifications</h3>
        <ul className="space-y-1.5 text-ink/80">
          {certifications.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
