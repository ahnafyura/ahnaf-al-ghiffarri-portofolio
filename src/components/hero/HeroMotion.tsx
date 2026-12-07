"use client";

import { useEffect, useRef } from "react";
import { loadHeroFx } from "@/lib/wasm";

/**
 * Drives the hero's floating cards and the warped headline word.
 * All content is server-rendered; this only adds motion after hydration.
 * If WASM fails to load or the user prefers reduced motion, nothing moves
 * and the static layout stays as is.
 */
export function HeroMotion({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const cards = Array.from(el.querySelectorAll<HTMLElement>("[data-card]"));
    const strips = Array.from(el.querySelectorAll<HTMLElement>("[data-strip]"));

    let cancelled = false;
    let raf = 0;
    let visible = true;
    let last = 0;
    let px = 0;
    let py = 0;
    let tpx = 0;
    let tpy = 0;
    let warp = 0;
    let warpTarget = 0;

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      tpx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
      tpy = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
    };
    const onLeave = () => {
      tpx = 0;
      tpy = 0;
    };
    const target = el.querySelector<HTMLElement>("[data-warp-target]");
    const onEnter = () => (warpTarget = 1);
    const onOut = () => (warpTarget = 0);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? true;
      if (visible && !raf && fx) raf = requestAnimationFrame(frame);
    });

    let fx: Awaited<ReturnType<typeof loadHeroFx>> | null = null;

    function frame(now: number) {
      raf = 0;
      if (cancelled || !fx || !visible) return;
      const dt = last ? (now - last) / 1000 : 0.016;
      last = now;
      px += (tpx - px) * 0.12;
      py += (tpy - py) * 0.12;
      warp += (warpTarget - warp) * 0.1;
      fx.step(dt, px, py, warp);

      const c = fx.cards();
      const s = fx.stride;
      cards.forEach((node, i) => {
        const o = i * s;
        node.style.transform = `translate3d(${c[o]}px, ${c[o + 1]}px, 0) rotateX(${c[o + 2]}deg) rotateY(${c[o + 3]}deg) scale(${c[o + 4]})`;
      });
      const st = fx.strips();
      strips.forEach((node, i) => {
        node.style.transform = `translate3d(${st[i] ?? 0}px, 0, 0)`;
      });
      raf = requestAnimationFrame(frame);
    }

    loadHeroFx(cards.length)
      .then((instance) => {
        if (cancelled) return;
        fx = instance;
        el.addEventListener("pointermove", onMove, { passive: true });
        el.addEventListener("pointerleave", onLeave);
        target?.addEventListener("pointerenter", onEnter);
        target?.addEventListener("pointerleave", onOut);
        io.observe(el);
        raf = requestAnimationFrame(frame);
      })
      .catch(() => {
        /* Static layout remains: acceptable fallback. */
      });

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      io.disconnect();
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      target?.removeEventListener("pointerenter", onEnter);
      target?.removeEventListener("pointerleave", onOut);
    };
  }, []);

  return (
    <div ref={root} className="relative" style={{ perspective: "1200px" }}>
      {children}
    </div>
  );
}
