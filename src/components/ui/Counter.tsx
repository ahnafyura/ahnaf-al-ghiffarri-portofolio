"use client";

import { useEffect, useRef } from "react";

interface Props {
  value: number;
  prefix?: string;
  suffix?: string;
}

/**
 * Counts up once when scrolled into view. The server HTML already holds the final
 * number, so it reads correctly without JS; the animation writes straight to the node.
 */
export function Counter({ value, prefix = "", suffix = "" }: Props) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const write = (n: number) => {
      el.textContent = `${prefix}${n}${suffix}`;
    };
    write(0);
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e?.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min(1, (now - start) / 1400);
        write(Math.round(value * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      write(value);
    };
  }, [value, prefix, suffix]);

  return <span ref={ref}>{`${prefix}${value}${suffix}`}</span>;
}
