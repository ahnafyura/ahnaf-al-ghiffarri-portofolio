import { profile } from "@/content/profile";
import { skills } from "@/content/awards";
import { SectionTitle } from "@/components/ui/SectionTitle";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="container-x section-y">
      <SectionTitle eyebrow="About" id="about-title">
        Computer Engineering, <span className="italic aurora-text">applied.</span>
      </SectionTitle>

      <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <p className="text-lg leading-relaxed text-ink/80">{profile.summary}</p>
          <dl className="mt-10 grid grid-cols-3 gap-4">
            {profile.stats.map((s) => (
              <div key={s.label} className="rounded-2xl border border-line bg-paper p-4">
                <dd className="font-display text-2xl italic sm:text-3xl">{s.value}</dd>
                <dt className="mt-1 text-xs text-mute">{s.label}</dt>
              </div>
            ))}
          </dl>
        </div>

        <div className="space-y-5">
          {skills.map((g) => (
            <div key={g.label}>
              <h3 className="eyebrow mb-2">{g.label}</h3>
              <ul className="flex flex-wrap gap-2">
                {g.items.map((i) => (
                  <li key={i} className="rounded-full border border-line bg-paper px-3 py-1 text-sm">
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
