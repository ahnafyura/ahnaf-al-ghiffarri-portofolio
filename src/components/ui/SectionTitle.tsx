import { Words } from "./Words";

interface Props {
  eyebrow: string;
  lead: string;
  accent: string;
  id?: string;
  /** Section number shown before the label, e.g. "03". */
  n?: string;
  align?: "left" | "center";
}

export function SectionTitle({ eyebrow, lead, accent, id, n, align = "left" }: Props) {
  const center = align === "center";
  return (
    <div className={`mb-12 max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      <p className={`eyebrow flex items-center gap-2 ${center ? "justify-center" : ""}`} data-reveal>
        <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-brand" />
        {n ? <span className="text-brand">{n}</span> : null}
        <span>{eyebrow}</span>
      </p>
      <h2 id={id} data-reveal="words" className="mt-3 font-display text-4xl leading-[1.05] sm:text-6xl">
        <Words text={lead} />
        <Words text={accent} start={lead.split(" ").length} className="italic aurora-text" />
      </h2>
    </div>
  );
}
