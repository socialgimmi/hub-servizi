"use client";

import { useEffect, useRef } from "react";
import { ARC_TONES } from "@/components/brand/Arcs";
import { colors } from "@/design/tokens";

const BANDS = [300, 450, 600, 750]; // radii (centre of each band), viewBox 1000
const WIDTH = 104;

/**
 * Hero motif: the cover arcs draw themselves in, a thin orbit with a copper "satellite"
 * turns slowly around them (the coordinator), and each band shifts with the pointer
 * (desktop) or the scroll (touch) at its own depth. Transform-only, off with reduced motion.
 */
export function HeroArcs({ className = "" }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = ref.current;
    if (!svg || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const groups = Array.from(svg.querySelectorAll<SVGGElement>("[data-depth]"));
    let tx = 0,
      ty = 0,
      cx = 0,
      cy = 0,
      raf = 0,
      visible = true;

    const tick = () => {
      cx += (tx - cx) * 0.06;
      cy += (ty - cy) * 0.06;
      for (const g of groups) {
        const d = Number(g.dataset.depth);
        g.style.transform = `translate3d(${cx * d}px, ${cy * d}px, 0)`;
      }
      raf = visible ? requestAnimationFrame(tick) : 0;
    };
    const start = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const fine = window.matchMedia("(pointer: fine)").matches;
    const onPointer = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth - 0.5) * -28;
      ty = (e.clientY / window.innerHeight - 0.5) * -20;
      start();
    };
    const onScroll = () => {
      ty = Math.min(window.scrollY, 800) * -0.06;
      start();
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
    });
    io.observe(svg);
    if (fine) window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <svg ref={ref} viewBox="0 0 1000 1000" aria-hidden="true" focusable="false" className={className} preserveAspectRatio="xMaxYMax meet">
      {BANDS.map((r, i) => {
        const len = Math.ceil((Math.PI * r) / 2);
        return (
          <g key={r} data-depth={(0.4 + i * 0.25).toFixed(2)} style={{ willChange: "transform" }}>
            <path
              className="arc-draw"
              d={`M ${1000 - r} 1000 A ${r} ${r} 0 0 1 1000 ${1000 - r}`}
              fill="none"
              stroke={ARC_TONES[i]}
              strokeWidth={WIDTH}
              style={{ ["--arc-len" as string]: len, ["--arc-delay" as string]: `${0.15 + (3 - i) * 0.12}s` }}
            />
          </g>
        );
      })}
      <g data-depth="1.6">
        <path d="M 110 1000 A 890 890 0 0 1 1000 110" fill="none" stroke={colors.sand[400]} strokeWidth="1.5" strokeDasharray="2 10" />
        <g className="arc-spin" style={{ transformOrigin: "1000px 1000px" }}>
          <circle cx={1000 - 890 * Math.cos(Math.PI / 3)} cy={1000 - 890 * Math.sin(Math.PI / 3)} r="9" fill={colors.accent[500]} />
        </g>
      </g>
    </svg>
  );
}
