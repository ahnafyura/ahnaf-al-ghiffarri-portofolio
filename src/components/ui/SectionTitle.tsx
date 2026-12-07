interface Props {
  eyebrow: string;
  children: React.ReactNode;
  id?: string;
}

export function SectionTitle({ eyebrow, children, id }: Props) {
  return (
    <div className="mb-12 max-w-2xl">
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id} className="mt-3 font-display text-4xl leading-[1.05] sm:text-6xl">
        {children}
      </h2>
    </div>
  );
}
