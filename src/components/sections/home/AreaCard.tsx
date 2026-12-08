"use client";

import { useId, useState } from "react";
import { Plus, ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { AreaIcon } from "@/components/illustrations/AreaIcon";
import { Arcs } from "@/components/brand/Arcs";
import type { Area } from "@/content/types";

/**
 * Area card: hover (desktop) or tap on "+" (touch) slides up a dark panel with the services.
 * The whole card links to the area page.
 */
export function AreaCard({ area, index, discover, toggleLabel }: { area: Area; index: number; discover: string; toggleLabel: string }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <article
      data-reveal
      style={{ ["--reveal-i" as string]: index }}
      data-open={open || undefined}
      className="group relative isolate flex min-h-[25rem] flex-col overflow-hidden rounded-md bg-white p-7 shadow-soft transition-shadow duration-500 ease-hub hover:shadow-lift md:min-h-[30rem] md:p-9"
    >
      <Arcs
        className="pointer-events-none absolute -bottom-4 -right-4 -z-10 h-36 w-auto origin-bottom-right opacity-80 transition-transform duration-700 ease-hub group-hover:scale-110 md:h-64 md:opacity-100"
      />
      <div className="flex items-start justify-between">
        <span className="font-display text-5xl font-extralight leading-none text-sand-500 md:text-6xl">{area.number}</span>
        <AreaIcon slug={area.slug} className="size-11 text-earth-600" />
      </div>
      <div className="mt-auto pt-16">
        <h3 className="font-display text-3xl font-medium uppercase tracking-[0.04em] text-earth-800 md:text-4xl">{area.name}</h3>
        <p className="mt-1 text-sm text-sand-700">{area.subtitle}</p>
        <p className="mt-5 max-w-sm text-earth-600">{area.summary}</p>
        <p className="eyebrow mt-6 text-sand-700">{area.audienceShort}</p>
      </div>

      {/* Services panel */}
      <div
        id={panelId}
        className="surface-dark absolute inset-0 z-10 flex translate-y-full flex-col bg-earth-700 p-7 text-cream transition-transform duration-500 ease-hub group-hover:translate-y-0 group-has-[a:focus-visible]:translate-y-0 group-data-[open]:translate-y-0 motion-reduce:transition-none md:p-9"
      >
        <span className="font-display text-5xl font-extralight leading-none text-sand-400 md:text-6xl">{area.number}</span>
        <p className="mt-6 font-display text-2xl font-medium uppercase tracking-[0.04em]">{area.name}</p>
        <ul className="mt-6 space-y-3">
          {area.highlights.map((h) => (
            <li key={h} className="flex gap-3 text-sand-200">
              <span aria-hidden="true" className="mt-2.5 h-px w-4 shrink-0 bg-accent-200" />
              {h}
            </li>
          ))}
        </ul>
        <span className="mt-auto flex items-center gap-2 pt-6 font-semibold text-accent-200">
          {area.cta}
          <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>

      <Link
        href={`/${area.slug}`}
        className="absolute inset-0 z-20 rounded-md focus-visible:outline-offset-[-4px]"
        data-cursor={discover}
      >
        <span className="sr-only">
          {area.cta} — {area.subtitle}
        </span>
      </Link>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={`${toggleLabel}: ${area.name}`}
        onClick={() => setOpen((v) => !v)}
        className="absolute right-5 top-[5.5rem] z-30 flex size-11 items-center justify-center rounded-full border border-earth-700/20 bg-white text-earth-700 transition-[transform,background-color,color] duration-300 group-data-[open]:rotate-45 group-data-[open]:bg-cream lg:hidden"
      >
        <Plus aria-hidden="true" className="size-5" strokeWidth={1.5} />
      </button>
    </article>
  );
}
