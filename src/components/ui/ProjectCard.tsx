import Image from "next/image";
import type { Project } from "@/lib/types";

const catLabel = { web: "Web", ai: "AI", robotics: "Robotics" } as const;

export function ProjectCard({ project: p, showCategory = false }: { project: Project; showCategory?: boolean }) {
  const body = (
    <>
      <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-aurora">
        {p.image ? (
          <Image
            src={p.image}
            alt={`${p.title} preview`}
            fill
            sizes="(min-width:1024px) 360px, (min-width:640px) 45vw, 92vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
        ) : (
          <span className="absolute inset-0 flex flex-col justify-between p-5">
            <span className="font-mono text-[0.72rem] text-ink/60">{catLabel[p.category]}</span>
            <span className="font-display text-[1.7rem] leading-[1.05] text-ink">{p.title}</span>
            <span className="truncate font-mono text-[0.72rem] text-ink/60">{p.stack.slice(0, 3).join(" · ")}</span>
          </span>
        )}
        {showCategory && (
          <span className="absolute bottom-3 right-3 rounded-full bg-white/80 px-2.5 py-0.5 font-mono text-[0.7rem] text-ink backdrop-blur">
            {catLabel[p.category]}
          </span>
        )}
        {p.badge && (
          <span className="absolute left-3 top-3 rounded-full bg-ink px-3 py-1 text-xs text-paper">{p.badge}</span>
        )}
      </div>

      <div className="mt-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-medium leading-snug">{p.title}</h3>
          {p.org && <p className="text-sm text-mute">{p.org}</p>}
        </div>
        {p.href && (
          <span aria-hidden className="mt-0.5 text-xl transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
            ↗
          </span>
        )}
      </div>
      <p className="mt-2 text-sm leading-relaxed text-ink/75">{p.description}</p>
      <ul className="mt-3 flex flex-wrap gap-1.5">
        {p.stack.map((s) => (
          <li key={s} className="rounded-full border border-line px-2.5 py-0.5 text-xs text-mute">
            {s}
          </li>
        ))}
      </ul>
    </>
  );

  const cls = "group block h-full rounded-3xl border border-line bg-paper p-3 pb-5 transition-shadow hover:shadow-[0_20px_50px_-24px_rgba(17,17,17,0.35)]";

  return p.href ? (
    <a href={p.href} target="_blank" rel="noopener noreferrer" className={cls}>
      {body}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  ) : (
    <div className={cls}>{body}</div>
  );
}
