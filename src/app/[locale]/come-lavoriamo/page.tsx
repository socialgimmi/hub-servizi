import { ArrowRight, ArrowDown } from "lucide-react";
import { processPage as P } from "@/content/it/process";
import { metadataFor, resolvePage, type PageProps } from "@/lib/page";
import { PageHero, ClosingCta } from "@/components/sections/pages/PageHero";
import { Section, Eyebrow, SectionHeader } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Arcs, ARC_TONES_DARK } from "@/components/brand/Arcs";
import { ProcessTimeline } from "@/components/sections/home/ProcessTimeline";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqJsonLd } from "@/lib/jsonld";

export const generateMetadata = metadataFor("/come-lavoriamo", () => ({
  title: P.metaTitle,
  description: P.metaDescription,
}));

export default async function ComeLavoriamo(props: PageProps) {
  const { content, notice } = await resolvePage(props, "/come-lavoriamo");
  const steps = content.home.process.steps;

  return (
    <>
      <PageHero eyebrow={P.eyebrow} title={P.title} lead={P.lead} notice={notice}>
        <Button href="/contatti">{content.ui.nav.cta}</Button>
      </PageHero>

      {/* Model */}
      <Section tone="white" labelledBy="model-title">
        <div className="container-hub">
          <SectionHeader id="model-title" eyebrow={P.model.eyebrow} title={P.model.title} />
          <div className="mt-14 grid items-stretch gap-4 lg:grid-cols-[1fr_auto_1.2fr_auto_1fr]">
            {P.model.columns.map((col, i) => (
              <div key={col.title} className="contents">
                <div
                  data-reveal
                  style={{ ["--reveal-i" as string]: i }}
                  className={`relative overflow-hidden rounded-md p-7 md:p-9 ${
                    i === 1 ? "surface-dark bg-earth-700 text-cream shadow-lift" : "bg-cream text-earth-700"
                  }`}
                >
                  {i === 1 && <Arcs tones={ARC_TONES_DARK} className="pointer-events-none absolute bottom-0 right-0 h-48 w-auto" />}
                  <p className={`eyebrow ${i === 1 ? "text-sand-300" : "text-sand-700"}`}>{col.role}</p>
                  <h3 className="mt-3 font-display text-2xl font-medium">{col.title}</h3>
                  <ul className="relative mt-6 space-y-3">
                    {col.items.map((it) => (
                      <li key={it} className={`flex gap-3 ${i === 1 ? "text-sand-200" : "text-earth-600"}`}>
                        <span aria-hidden="true" className={`mt-2.5 h-px w-4 shrink-0 ${i === 1 ? "bg-accent-200" : "bg-accent-700"}`} />
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
                {i < 2 && (
                  <div aria-hidden="true" className="flex items-center justify-center gap-2 py-1 text-sand-700 lg:flex-col lg:px-2">
                    <ArrowDown className="size-5 lg:hidden" strokeWidth={1.5} />
                    <ArrowRight className="hidden size-5 lg:block" strokeWidth={1.5} />
                    <span className="eyebrow !text-[0.6rem]">{P.model.flows[i]}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Cycle */}
      <Section tone="cream" labelledBy="cycle-title">
        <div className="container-hub">
          <SectionHeader id="cycle-title" eyebrow={P.steps.eyebrow} title={P.steps.title} />
          <div className="mt-16 lg:mt-24">
            <ProcessTimeline steps={steps} stepLabel={content.ui.common.step} />
          </div>
        </div>
      </Section>

      {/* Network */}
      <Section tone="darker" id="partner" labelledBy="network-title" className="overflow-hidden">
        <Arcs tones={ARC_TONES_DARK} corner="tr" className="pointer-events-none absolute right-0 top-0 h-[26rem] w-auto opacity-60" />
        <div className="container-hub relative">
          <SectionHeader id="network-title" eyebrow={P.network.eyebrow} title={P.network.title} lead={P.network.lead} align="split" />
          <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {P.network.byArea.map((a, i) => (
              <div key={a.area} data-reveal style={{ ["--reveal-i" as string]: i }} className="rounded-md border border-cream/15 p-6">
                <p className="font-display text-sm text-sand-400">0{i + 1}</p>
                <h3 className="mt-2 font-display text-xl font-medium uppercase tracking-[0.04em] text-cream">{a.area}</h3>
                <ul className="mt-5 space-y-2 text-sand-300">
                  {a.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-20 grid gap-14 lg:grid-cols-2">
            <div>
              <Eyebrow className="mb-8">{P.network.criteriaTitle}</Eyebrow>
              <ul className="space-y-6">
                {P.network.criteria.map((c, i) => (
                  <li key={c.title} className="grid grid-cols-[3rem_1fr] border-t border-cream/15 pt-6">
                    <span className="font-display text-2xl font-extralight text-accent-200">{i + 1}</span>
                    <span>
                      <span className="block font-display text-xl text-cream">{c.title}</span>
                      <span className="mt-1 block text-sand-300">{c.text}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <Eyebrow className="mb-8">{P.network.managementTitle}</Eyebrow>
              <ul className="space-y-6">
                {P.network.management.map((c) => (
                  <li key={c.title} className="border-t border-cream/15 pt-6">
                    <span className="block font-display text-xl text-cream">{c.title}</span>
                    <span className="mt-1 block text-sand-300">{c.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* FAQ */}
      <Section tone="white" labelledBy="faq-title">
        <div className="container-hub grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow className="mb-6">{P.faq.eyebrow}</Eyebrow>
            <h2 id="faq-title" className="text-h2">
              {P.faq.title}
            </h2>
          </div>
          <div className="divide-y divide-earth-700/10 border-y border-earth-700/10 lg:col-span-8">
            {P.faq.items.map((f) => (
              <details key={f.q} className="group py-2">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 font-display text-xl text-earth-800 [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden="true" className="relative size-4 shrink-0">
                    <span className="absolute left-0 top-1/2 h-px w-4 bg-earth-700" />
                    <span className="absolute left-1/2 top-0 h-4 w-px bg-earth-700 transition-transform duration-300 group-open:scale-y-0" />
                  </span>
                </summary>
                <p className="pb-5 pr-10 text-earth-600">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </Section>

      <ClosingCta title={P.closing.title} text={P.closing.text}>
        <Button href={P.closing.cta.href}>{P.closing.cta.label}</Button>
      </ClosingCta>
      <JsonLd data={faqJsonLd(P.faq.items)} />
    </>
  );
}
