"use client";

import { useRef, useState } from "react";
import { m, useMotionValueEvent, useScroll, useSpring, useReducedMotion } from "motion/react";
import type { Step } from "@/content/types";

/**
 * The 5-phase service cycle. A progress line fills as the section scrolls through the viewport
 * (horizontal on desktop, vertical on mobile) and each phase lights up when the line reaches it.
 */
export function ProcessTimeline({ steps, stepLabel }: { steps: Step[]; stepLabel: string }) {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  const [reached, setReached] = useState(reduce ? steps.length : 0);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (reduce) return;
    const n = Math.min(steps.length, Math.floor(v * steps.length + 0.35));
    setReached((prev) => (prev === n ? prev : n));
  });

  const lit = reduce ? steps.length : Math.max(reached, 0);

  return (
    <ol ref={ref} className="relative grid gap-10 pl-12 lg:grid-cols-5 lg:gap-6 lg:pl-0 lg:pt-16">
      {/* Track + progress */}
      <span aria-hidden="true" className="absolute bottom-2 left-[11px] top-2 w-px bg-earth-700/15 lg:bottom-auto lg:left-0 lg:right-0 lg:top-[11px] lg:h-px lg:w-auto" />
      <m.span
        aria-hidden="true"
        style={{ scaleY: reduce ? 1 : progress }}
        className="absolute bottom-2 left-[11px] top-2 w-px origin-top bg-accent-700 lg:hidden"
      />
      <m.span
        aria-hidden="true"
        style={{ scaleX: reduce ? 1 : progress }}
        className="absolute left-0 right-0 top-[11px] hidden h-px origin-left bg-accent-700 lg:block"
      />
      {steps.map((s, i) => {
        const on = i < lit;
        return (
          <li key={s.title} className="relative">
            <span
              aria-hidden="true"
              className={`absolute -left-12 top-0 flex size-6 items-center justify-center rounded-full border transition-[background-color,border-color,transform] duration-500 ease-hub lg:-top-16 lg:left-0 ${
                on ? "scale-100 border-accent-700 bg-accent-700" : "scale-90 border-earth-700/25 bg-cream"
              }`}
            >
              <span className={`size-2 rounded-full transition-colors duration-500 ${on ? "bg-white" : "bg-earth-700/25"}`} />
            </span>
            <p className="font-display text-sm text-sand-700">
              <span className="sr-only">{stepLabel} </span>
              {String(i + 1).padStart(2, "0")}
            </p>
            <h3 className={`mt-2 font-display text-2xl font-medium transition-colors duration-500 ${on ? "text-earth-800" : "text-earth-500"}`}>{s.title}</h3>
            <p className="mt-3 text-earth-600">{s.text}</p>
            <p className="mt-3 text-sm text-earth-500">{s.detail}</p>
          </li>
        );
      })}
    </ol>
  );
}
