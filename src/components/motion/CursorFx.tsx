"use client";

import { useEffect, useRef } from "react";

/**
 * Desktop-only micro-interactions:
 *  - a soft ring that follows the pointer and expands with a label over [data-cursor] elements;
 *  - a light magnetic pull on [data-magnetic] CTAs.
 * The native cursor is never hidden. Disabled on touch devices and with reduced motion.
 */
export function CursorFx() {
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || reduce.matches || !ring.current) return;

    const el = ring.current;
    let x = -100,
      y = -100,
      cx = x,
      cy = y,
      raf = 0;
    let magnet: HTMLElement | null = null;

    const loop = () => {
      cx += (x - cx) * 0.2;
      cy += (y - cy) * 0.2;
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const releaseMagnet = () => {
      if (magnet) magnet.style.transform = "";
      magnet = null;
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      el.classList.add("is-visible");
      const target = e.target instanceof Element ? e.target : null;
      const cursorEl = target?.closest<HTMLElement>("[data-cursor]");
      el.classList.toggle("is-active", Boolean(cursorEl));
      if (label.current) label.current.textContent = cursorEl?.dataset.cursor ?? "";

      const m = target?.closest<HTMLElement>("[data-magnetic]") ?? null;
      if (m !== magnet) releaseMagnet();
      if (m) {
        magnet = m;
        const r = m.getBoundingClientRect();
        const dx = (x - (r.left + r.width / 2)) / r.width;
        const dy = (y - (r.top + r.height / 2)) / r.height;
        m.style.transform = `translate3d(${dx * 10}px, ${dy * 8}px, 0)`;
      }
    };
    const onLeave = () => {
      el.classList.remove("is-visible", "is-active");
      releaseMagnet();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      releaseMagnet();
    };
  }, []);

  return (
    <div ref={ring} className="cursor-ring" aria-hidden="true">
      <span ref={label} />
    </div>
  );
}
