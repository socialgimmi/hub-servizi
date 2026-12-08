import { aboutPage as A } from "@/content/it/about";
import { metadataFor, resolvePage, type PageProps } from "@/lib/page";
import { PageHero, ClosingCta } from "@/components/sections/pages/PageHero";
import { Section, Eyebrow, SectionHeader } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Arcs, ARC_TONES_DARK } from "@/components/brand/Arcs";
import { Presence } from "@/components/sections/home/HomeSections";

export const generateMetadata = metadataFor("/chi-siamo", () => ({ title: A.metaTitle, description: A.metaDescription }));

export default async function ChiSiamo(props: PageProps) {
  const { content, notice } = await resolvePage(props, "/chi-siamo");

  return (
    <>
      <PageHero eyebrow={A.eyebrow} title={A.title} lead={A.lead} notice={notice} />

      <Section tone="white" labelledBy="vm-title">
        <h2 id="vm-title" className="sr-only">
          {A.vision.label} · {A.mission.label}
        </h2>
        <div className="container-hub grid gap-6 lg:grid-cols-2">
          {[A.vision, A.mission].map((b, i) => (
            <article
              key={b.label}
              data-reveal
              style={{ ["--reveal-i" as string]: i }}
              className={`relative overflow-hidden rounded-md p-8 md:p-12 ${i === 0 ? "bg-cream" : "surface-dark bg-earth-700 text-cream"}`}
            >
              <Arcs tones={i === 1 ? ARC_TONES_DARK : undefined} className="pointer-events-none absolute bottom-0 right-0 h-48 w-auto opacity-80" />
              <Eyebrow as="span">{b.label}</Eyebrow>
              <p className="relative mt-8 font-display text-[clamp(1.5rem,1.1rem+1.4vw,2.2rem)] font-light leading-snug">{b.text}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="cream" labelledBy="values-title">
        <div className="container-hub">
          <SectionHeader id="values-title" eyebrow={A.values.eyebrow} title={A.values.title} />
          <ul className="mt-14 grid gap-px overflow-hidden rounded-md bg-earth-700/10 sm:grid-cols-2 lg:grid-cols-4">
            {A.values.items.map((v, i) => (
              <li key={v.title} data-reveal style={{ ["--reveal-i" as string]: i }} className="bg-cream p-7 md:p-8">
                <span className="font-display text-4xl font-extralight text-sand-600">0{i + 1}</span>
                <h3 className="mt-6 font-display text-2xl font-medium text-earth-800">{v.title}</h3>
                <p className="mt-2 text-earth-600">{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="white" labelledBy="identity-title" className="!pb-0">
        <div className="container-hub grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow className="mb-6">{A.start.eyebrow}</Eyebrow>
            <h2 id="identity-title" className="text-h2">
              {A.start.title}
            </h2>
            <p className="text-lead mt-6 text-earth-600">{A.start.text}</p>
          </div>
          <dl className="divide-y divide-earth-700/10 border-y border-earth-700/10 lg:col-span-6 lg:col-start-7">
            {A.identity.map((row) => (
              <div key={row.label} className="grid gap-1 py-5 sm:grid-cols-[12rem_1fr] sm:gap-6">
                <dt className="eyebrow pt-1 text-sand-700">{row.label}</dt>
                <dd className="text-earth-700">{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Presence data={content.home.presence} />

      <ClosingCta title={A.closing.title} text={A.closing.text}>
        <Button href={A.closing.cta.href}>{A.closing.cta.label}</Button>
      </ClosingCta>
    </>
  );
}
