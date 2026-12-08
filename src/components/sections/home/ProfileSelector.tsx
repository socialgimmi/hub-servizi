"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, m } from "motion/react";
import { Button } from "@/components/ui/Button";
import { AreaIcon } from "@/components/illustrations/AreaIcon";
import { PROFILE_EVENT } from "@/components/forms/ContactForm";
import { motion as tokens } from "@/design/tokens";
import type { Area, AreaSlug, Profile } from "@/content/types";

/**
 * Accessible tabs (roving tabindex, arrow keys). Choosing a profile swaps services, outcome and CTA,
 * and pre-selects the same profile in the quick form further down the page.
 */
export function ProfileSelector({
  items,
  areas,
  outcomeLabel,
}: {
  items: Profile[];
  areas: Record<AreaSlug, Area>;
  outcomeLabel: string;
}) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const base = useId();
  const profile = items[active];

  const select = (i: number, focus = false) => {
    setActive(i);
    window.dispatchEvent(new CustomEvent(PROFILE_EVENT, { detail: items[i].id }));
    if (focus) tabs.current[i]?.focus();
  };

  const onKey = (e: KeyboardEvent) => {
    const last = items.length - 1;
    const map: Record<string, number> = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowDown: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      ArrowUp: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    };
    if (e.key in map) {
      e.preventDefault();
      select(map[e.key], true);
    }
  };

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
      <div role="tablist" aria-orientation="vertical" onKeyDown={onKey} className="no-scrollbar -mx-[var(--hub-gutter)] flex gap-2 overflow-x-auto px-[var(--hub-gutter)] lg:col-span-4 lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:px-0">
        {items.map((p, i) => {
          const selected = i === active;
          return (
            <button
              key={p.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              role="tab"
              id={`${base}-tab-${i}`}
              aria-selected={selected}
              aria-controls={`${base}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => select(i)}
              className={`group relative flex shrink-0 items-center gap-4 rounded-full border px-5 py-3 text-left transition-colors duration-300 lg:rounded-none lg:border-0 lg:border-b lg:border-cream/15 lg:px-0 lg:py-7 ${
                selected ? "border-accent-200 bg-accent-200 text-earth-900 lg:bg-transparent lg:text-cream" : "border-cream/25 text-sand-300 hover:text-cream"
              }`}
            >
              <span className="hidden font-display text-sm text-sand-300 lg:block">0{i + 1}</span>
              <span className="font-display text-base font-medium lg:text-3xl lg:font-light">{p.label}</span>
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 -bottom-px hidden h-px origin-left bg-accent-200 transition-transform duration-500 ease-hub lg:block ${selected ? "scale-x-100" : "scale-x-0"}`}
              />
            </button>
          );
        })}
      </div>

      <div id={`${base}-panel`} role="tabpanel" aria-labelledby={`${base}-tab-${active}`} tabIndex={0} className="relative min-h-[30rem] rounded-md lg:col-span-8">
        <AnimatePresence mode="wait" initial={false}>
          <m.div
            key={profile.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: tokens.duration.base, ease: tokens.ease }}
          >
            <ul className="flex flex-wrap gap-3" aria-label="Aree">
              {profile.areas.map((slug) => (
                <li key={slug} className="flex items-center gap-2 rounded-full border border-cream/20 py-1.5 pl-2 pr-4 text-sm text-sand-200">
                  <AreaIcon slug={slug} className="size-6 text-sand-300" />
                  {areas[slug].number} {areas[slug].name}
                </li>
              ))}
            </ul>
            <h3 className="mt-8 max-w-2xl font-display text-[clamp(1.7rem,1.2rem+1.8vw,2.6rem)] font-light leading-tight text-cream">{profile.headline}</h3>
            <ul className="mt-8 grid gap-x-10 gap-y-5 md:grid-cols-2">
              {profile.points.map((point, i) => (
                <m.li
                  key={point}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * tokens.stagger, duration: tokens.duration.base, ease: tokens.ease }}
                  className="flex gap-4 border-t border-cream/10 pt-5 text-sand-200"
                >
                  <span aria-hidden="true" className="font-display text-sm text-accent-200">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {point}
                </m.li>
              ))}
            </ul>
            <div className="mt-10 flex flex-col gap-6 rounded-md bg-earth-800 p-6 md:flex-row md:items-center md:justify-between md:p-8">
              <div>
                <p className="eyebrow text-sand-300">{outcomeLabel}</p>
                <p className="mt-2 max-w-md text-lg text-cream">{profile.outcome}</p>
              </div>
              <Button href={profile.cta.href} className="shrink-0">
                {profile.cta.label}
              </Button>
            </div>
          </m.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
