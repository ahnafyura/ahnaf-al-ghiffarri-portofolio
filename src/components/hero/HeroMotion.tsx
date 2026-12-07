"use client";

import { useEffect, useRef } from "react";
import { loadHeroFx } from "@/lib/wasm";

/**
 * Drives the orbiting GitHub cards and the warped headline word from the Rust/WASM module.
 * All content is server-rendered with a static ring layout; this only adds motion after
 * hydration. If WASM fails or the user prefers reduced motion, the static layout stays.
 */
export function HeroMotion({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ring = el.querySelector<HTMLElement>("[data-ring]");
    const cards = Array.from(el.querySelectorAll<HTMLElement>("[data-card]"));
    const strips = Array.from(el.querySelectorAll<HTMLElement>("[data-strip]"));
    const warpTarget = el.querySelector<HTMLElement>("[data-warp-target]");
    if (!ring) return;

    let cancelled = false;
    let raf = 0;
    let visible = true;
    let last = 0;
    let px = 0;
    let py = 0;
    let tpx = 0;
    let tpy = 0;
    let warp = 0;
    let warpGoal = 0;
    let kick = 0;
    let rx = 300;
    let rz = 130;
    let dragging = false;
    let lastX = 0;
    let moved = 0;
    let fx: Awaited<ReturnType<typeof loadHeroFx>> | null = null;

    const measure = () => {
      const w = ring.clientWidth;
      const mobile = w < 640;
      rx = mobile ? w * 0.3 : Math.min(w * 0.36, 420);
      rz = rx * (mobile ? 0.45 : 0.42);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(ring);

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      tpx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
      tpy = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
      if (dragging) {
        const dx = e.clientX - lastX;
        lastX = e.clientX;
        moved += Math.abs(dx);
        kick += dx * 0.012;
      }
    };
    const onLeave = () => {
      tpx = 0;
      tpy = 0;
    };
    const onDown = (e: PointerEvent) => {
      dragging = true;
      moved = 0;
      lastX = e.clientX;
    };
    const onUp = () => {
      dragging = false;
    };
    // A drag that started on a card must not open the repository.
    const onClickCapture = (e: MouseEvent) => {
      if (moved > 6) {
        e.preventDefault();
        e.stopPropagation();
      }
      moved = 0;
    };
    const onEnter = () => (warpGoal = 1);
    const onOut = () => (warpGoal = 0);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? true;
      if (visible && !raf && fx) raf = requestAnimationFrame(frame);
    });

    function frame(now: number) {
      raf = 0;
      if (cancelled || !fx || !visible) return;
      const dt = last ? (now - last) / 1000 : 0.016;
      last = now;
      px += (tpx - px) * 0.1;
      py += (tpy - py) * 0.1;
      warp += (warpGoal - warp) * 0.1;
      fx.step({ dt, px, py, warp, rx, rz, kick });
      kick = 0;

      const c = fx.cards();
      const s = fx.stride;
      cards.forEach((node, i) => {
        const o = i * s;
        const z = c[o + 2] ?? 0;
        node.style.transform = `translate(-50%,-50%) translate3d(${c[o]}px, ${c[o + 1]}px, ${z}px) rotateX(${c[o + 3]}deg) rotateY(${c[o + 4]}deg) scale(${c[o + 5]})`;
        node.style.setProperty("--fade", String(((1 - (c[o + 6] ?? 1)) * 0.85).toFixed(3)));
        node.style.zIndex = z > 0 ? "20" : "5";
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
        ring.addEventListener("pointerdown", onDown);
        window.addEventListener("pointerup", onUp);
        ring.addEventListener("click", onClickCapture, true);
        warpTarget?.addEventListener("pointerenter", onEnter);
        warpTarget?.addEventListener("pointerleave", onOut);
        io.observe(el);
        raf = requestAnimationFrame(frame);
      })
      .catch(() => {
        /* Static ring layout remains: acceptable fallback. */
      });

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      ring.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      ring.removeEventListener("click", onClickCapture, true);
      warpTarget?.removeEventListener("pointerenter", onEnter);
      warpTarget?.removeEventListener("pointerleave", onOut);
    };
  }, []);

  return <div ref={root}>{children}</div>;
}
