"use client";

import { useEffect, useRef, useState } from "react";

interface Props {
  links: { href: string; label: string }[];
  cvPath: string;
}

export function MobileMenu({ links, cvPath }: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const item = "block rounded-xl px-4 py-3 text-base hover:bg-cream";

  return (
    <div ref={ref} className="relative sm:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((v) => !v)}
        className="rounded-full bg-ink px-4 py-2 text-sm text-paper"
      >
        {open ? "Close" : "Menu"}
      </button>
      {open && (
        <ul
          id="mobile-menu"
          className="absolute right-0 mt-3 w-56 rounded-2xl border border-line bg-paper p-2 shadow-[0_20px_50px_-20px_rgba(17,17,17,0.35)]"
        >
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setOpen(false)} className={item}>
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a href={cvPath} download onClick={() => setOpen(false)} className={`${item} font-medium`}>
              Download CV
            </a>
          </li>
        </ul>
      )}
    </div>
  );
}
