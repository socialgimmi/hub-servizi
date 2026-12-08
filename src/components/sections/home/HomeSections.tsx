import { ShieldCheck, Clock3, Users } from "lucide-react";
import { Section, SectionHeader, Eyebrow } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Arcs, ARC_TONES_DARK } from "@/components/brand/Arcs";
import { ItalyMap } from "@/components/illustrations/ItalyMap";
import { ContactForm } from "@/components/forms/ContactForm";
import { ProfileSelector } from "./ProfileSelector";
import { ProcessTimeline } from "./ProcessTimeline";
import type { Content } from "@/content/types";

const benefitIcons = [Users, Clock3, ShieldCheck];

export function SingleContact({ data }: { data: Content["home"]["single"] }) {
  return (
    <Section tone="white" labelledBy="single-title">
      <div className="container-hub grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Eyebrow className="mb-6">{data.eyebrow}</Eyebrow>
          <h2 id="single-title" data-reveal className="text-h2">
            {data.title}
          </h2>
          <p data-reveal style={{ ["--reveal-i" as string]: 1 }} className="text-lead mt-6 text-earth-600">
            {data.lead}
          </p>
        </div>
        <ul className="grid gap-px self-end overflow-hidden rounded-md bg-earth-700/10 lg:col-span-7">
          {data.points.map((p, i) => {
            const Icon = benefitIcons[i % benefitIcons.length];
            return (
              <li key={p.title} data-reveal style={{ ["--reveal-i" as string]: i }} className="flex gap-6 bg-white p-6 md:p-8">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-cream text-earth-700">
                  <Icon aria-hidden="true" className="size-5" strokeWidth={1.5} />
                </span>
                <div>
                  <h3 className="font-display text-xl font-medium text-earth-800">{p.title}</h3>
                  <p className="mt-2 text-earth-600">{p.text}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}

export function Profiles({ content }: { content: Content }) {
  const p = content.home.profiles;
  return (
    <Section tone="dark" id="profili" labelledBy="profiles-title" className="overflow-hidden">
      <Arcs tones={ARC_TONES_DARK} corner="tr" className="pointer-events-none absolute right-0 top-0 h-[28rem] w-auto opacity-50" />
      <div className="container-hub relative">
        <SectionHeader id="profiles-title" eyebrow={p.eyebrow} title={p.title} lead={p.lead} align="split" />
        <div className="mt-14 lg:mt-20">
          <ProfileSelector items={p.items} areas={content.areas} outcomeLabel={p.outcomeLabel} />
        </div>
      </div>
    </Section>
  );
}

export function Process({ content }: { content: Content }) {
  const p = content.home.process;
  return (
    <Section tone="cream" id="come-funziona" labelledBy="process-title">
      <div className="container-hub">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader id="process-title" eyebrow={p.eyebrow} title={p.title} lead={p.lead} />
          <Button href={p.cta.href} variant="secondary" className="self-start lg:self-auto">
            {p.cta.label}
          </Button>
        </div>
        <div className="mt-16 lg:mt-24">
          <ProcessTimeline steps={p.steps} stepLabel={content.ui.common.step} />
        </div>
      </div>
    </Section>
  );
}

export function Partners({ data }: { data: Content["home"]["partners"] }) {
  return (
    <Section tone="darker" labelledBy="partners-title" className="overflow-hidden">
      <Arcs tones={ARC_TONES_DARK} corner="bl" className="pointer-events-none absolute bottom-0 left-0 h-[30rem] w-auto opacity-60" />
      <div className="container-hub relative grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Eyebrow className="mb-6">{data.eyebrow}</Eyebrow>
          <h2 id="partners-title" data-reveal className="font-display text-[clamp(1.7rem,1.2rem+1.8vw,2.7rem)] font-light leading-tight">
            {data.title}
          </h2>
          <p data-reveal style={{ ["--reveal-i" as string]: 1 }} className="mt-6 text-lg text-sand-300">
            {data.lead}
          </p>
          <div className="mt-10">
            <Button href={data.cta.href} variant="secondary">
              {data.cta.label}
            </Button>
          </div>
        </div>
        <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:col-span-7 lg:pl-8">
          {data.items.map((item, i) => (
            <li key={item.title} data-reveal style={{ ["--reveal-i" as string]: i % 2 }} className="border-t border-cream/15 pt-6">
              <svg viewBox="0 0 24 24" className="mb-5 size-6" aria-hidden="true" fill="none">
                <path d="M2 22A20 20 0 0 1 22 2" stroke="#ECBF9F" strokeWidth="2" />
                <path d="M9 22A13 13 0 0 1 22 9" stroke="#AA967B" strokeWidth="2" />
                <path d="M16 22a6 6 0 0 1 6-6" stroke="#D5C9B3" strokeWidth="2" />
              </svg>
              <h3 className="font-display text-xl font-medium text-cream">{item.title}</h3>
              <p className="mt-2 text-sand-300">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

const CITY_GEO = {
  Venezia: { lon: 12.24, lat: 45.49, hq: true, labelSide: "right" as const },
  Venice: { lon: 12.24, lat: 45.49, hq: true, labelSide: "right" as const },
  Milano: { lon: 9.19, lat: 45.46, labelSide: "left" as const },
  Milan: { lon: 9.19, lat: 45.46, labelSide: "left" as const },
  Brianza: { lon: 9.3, lat: 45.7, labelSide: "top" as const },
  Roma: { lon: 12.5, lat: 41.9, labelSide: "left" as const },
  Rome: { lon: 12.5, lat: 41.9, labelSide: "left" as const },
};

export function Presence({ data }: { data: Content["home"]["presence"] }) {
  const cities = data.cities.map((c) => ({ name: c.name, ...CITY_GEO[c.name as keyof typeof CITY_GEO] }));
  return (
    <Section tone="white" labelledBy="presence-title">
      <div className="container-hub grid items-center gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Eyebrow className="mb-6">{data.eyebrow}</Eyebrow>
          <h2 id="presence-title" data-reveal className="text-h2">
            {data.title}
          </h2>
          <p data-reveal style={{ ["--reveal-i" as string]: 1 }} className="text-lead mt-6 text-earth-600">
            {data.lead}
          </p>
          <ul className="mt-10 divide-y divide-earth-700/10 border-y border-earth-700/10">
            {data.cities.map((c, i) => (
              <li key={c.name} className="flex items-center justify-between py-4">
                <span className="flex items-center gap-3 font-display text-xl">
                  <span aria-hidden="true" className={`size-2.5 rounded-full ${i === 0 ? "bg-accent-700" : "bg-earth-700"}`} />
                  {c.name}
                </span>
                <span className="text-sm text-earth-500">{c.note}</span>
              </li>
            ))}
            <li className="flex items-center gap-3 py-4 text-sm text-earth-600">
              <span aria-hidden="true" className="h-px w-6 border-t border-dashed border-earth-500" />
              {data.expansion}
            </li>
          </ul>
        </div>
        <div className="relative lg:col-span-6 lg:col-start-7">
          <Arcs className="pointer-events-none absolute -bottom-10 -right-10 h-72 w-auto opacity-70" />
          <ItalyMap cities={cities} label={data.mapLabel} className="relative mx-auto w-full max-w-md" />
        </div>
      </div>
    </Section>
  );
}

export function FinalCta({ content }: { content: Content }) {
  const f = content.home.final;
  return (
    <Section tone="dark" id="richiesta" labelledBy="final-title" className="overflow-hidden">
      <Arcs tones={ARC_TONES_DARK} className="pointer-events-none absolute bottom-0 right-0 h-[36rem] w-auto opacity-70" />
      <div className="container-hub relative grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Eyebrow className="mb-6">{f.eyebrow}</Eyebrow>
          <h2 id="final-title" data-reveal className="text-h1">
            {f.title}
          </h2>
          <p data-reveal style={{ ["--reveal-i" as string]: 1 }} className="text-lead mt-6 text-sand-300">
            {f.lead}
          </p>
        </div>
        <div className="lg:col-span-7">
          <ContactForm copy={content.form} areas={content.areas} locale={content.locale} variant="short" />
        </div>
      </div>
    </Section>
  );
}
