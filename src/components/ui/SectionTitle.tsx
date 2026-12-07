import { Words } from "./Words";

interface Props {
  eyebrow: string;
  lead: string;
  accent: string;
  id?: string;
}

export function SectionTitle({ eyebrow, lead, accent, id }: Props) {
  return (
    <div className="mb-12 max-w-2xl">
      <p className="eyebrow" data-reveal>
        {eyebrow}
      </p>
      <h2 id={id} data-reveal="words" className="mt-3 font-display text-4xl leading-[1.05] sm:text-6xl">
        <Words text={lead} />
        <Words text={accent} start={lead.split(" ").length} className="italic aurora-text" />
      </h2>
    </div>
  );
}
