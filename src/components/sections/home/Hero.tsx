import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Section";
import { HeroArcs } from "./HeroArcs";
import type { Content } from "@/content/types";

export function Hero({ hero }: { hero: Content["home"]["hero"] }) {
  return (
    <section aria-labelledby="hero-title" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-sand-50 pt-28 md:pt-36">
      <HeroArcs className="pointer-events-none absolute bottom-0 right-0 -z-10 h-[62svh] w-auto max-w-none opacity-90 sm:h-[78svh] lg:h-[92svh]" />
      <div className="container-hub flex flex-1 flex-col">
        <div className="max-w-4xl">
          <Eyebrow className="hero-in mb-8">{hero.eyebrow}</Eyebrow>
          <h1 id="hero-title" className="text-display text-earth-800">
            <span className="block">{hero.titleLight}</span>
            <span className="block font-medium text-earth-700">{hero.titleStrong}</span>
          </h1>
          <p className="hero-in text-lead mt-8 max-w-2xl text-earth-600" style={{ ["--d" as string]: "0.25s" }}>
            {hero.lead}
          </p>
          <div className="hero-in mt-10 flex flex-wrap gap-4" style={{ ["--d" as string]: "0.4s" }}>
            <Button href={hero.primary.href}>{hero.primary.label}</Button>
            <Button href={hero.secondary.href} variant="secondary">
              {hero.secondary.label}
            </Button>
          </div>
        </div>

        <ul className="hero-in mt-auto grid grid-cols-2 gap-x-6 gap-y-6 border-t border-earth-700/15 py-8 md:grid-cols-4" style={{ ["--d" as string]: "0.6s" }}>
          {hero.facts.map((f) => (
            <li key={f.label} className="flex items-baseline gap-3">
              <span className="font-display text-4xl font-extralight leading-none text-earth-800 md:text-5xl">{f.value}</span>
              <span className="max-w-[14ch] text-sm leading-snug text-earth-600">{f.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
