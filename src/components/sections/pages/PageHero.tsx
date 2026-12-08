import type { ReactNode } from "react";
import { Eyebrow } from "@/components/ui/Section";
import { Arcs } from "@/components/brand/Arcs";

/** Hero for inner pages: editorial title on sand, arcs anchored to the corner. */
export function PageHero({
  eyebrow,
  title,
  lead,
  children,
  aside,
  notice,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  children?: ReactNode;
  aside?: ReactNode;
  notice?: string;
}) {
  return (
    <section aria-labelledby="page-title" className="relative isolate overflow-hidden bg-sand-50 pb-16 pt-32 md:pb-24 md:pt-44">
      <Arcs className="pointer-events-none absolute bottom-0 right-0 -z-10 h-[22rem] w-auto opacity-80 md:h-[34rem]" />
      <div className="container-hub">
        {notice && (
          <p role="note" className="mb-10 inline-block rounded-sm border-l-2 border-accent-700 bg-white px-4 py-3 text-sm text-earth-700 shadow-soft">
            {notice}
          </p>
        )}
        <div className={aside ? "grid items-end gap-12 lg:grid-cols-12" : ""}>
          <div className={aside ? "lg:col-span-7" : "max-w-4xl"}>
            <Eyebrow className="hero-in mb-8">{eyebrow}</Eyebrow>
            <h1 id="page-title" className="text-h1 text-earth-800">
              {title}
            </h1>
            {lead && (
              <p className="hero-in text-lead mt-8 max-w-2xl text-earth-600" style={{ ["--d" as string]: "0.2s" }}>
                {lead}
              </p>
            )}
            {children && (
              <div className="hero-in mt-10 flex flex-wrap gap-4" style={{ ["--d" as string]: "0.35s" }}>
                {children}
              </div>
            )}
          </div>
          {aside && <div className="lg:col-span-5">{aside}</div>}
        </div>
      </div>
    </section>
  );
}

export function ClosingCta({ title, text, children }: { title: string; text: string; children: ReactNode }) {
  return (
    <section aria-labelledby="closing-title" className="surface-dark relative overflow-hidden bg-earth-700 py-20 text-cream md:py-28">
      <Arcs tones={["#6B604E", "#5E5444", "#564C3D", "#51473A"]} className="pointer-events-none absolute bottom-0 right-0 h-[26rem] w-auto opacity-80" />
      <div className="container-hub relative flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <h2 id="closing-title" data-reveal className="text-h2">
            {title}
          </h2>
          <p data-reveal style={{ ["--reveal-i" as string]: 1 }} className="text-lead mt-6 text-sand-300">
            {text}
          </p>
        </div>
        <div className="flex flex-wrap gap-4">{children}</div>
      </div>
    </section>
  );
}
