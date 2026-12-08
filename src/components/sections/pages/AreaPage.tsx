import { Link } from "@/i18n/navigation";
import { ArrowUpRight } from "lucide-react";
import type { Content, AreaSlug } from "@/content/types";
import { Section, Eyebrow } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Arcs, ARC_TONES_DARK } from "@/components/brand/Arcs";
import { AreaIcon } from "@/components/illustrations/AreaIcon";
import { PhotoPlaceholder } from "@/components/illustrations/PhotoPlaceholder";
import { JsonLd } from "@/components/seo/JsonLd";
import { serviceJsonLd } from "@/lib/jsonld";
import { PageHero, ClosingCta } from "./PageHero";

const LG_COLS: Record<number, string> = { 1: "", 2: "lg:grid-cols-2", 3: "lg:grid-cols-3", 4: "lg:grid-cols-4" };

/** Shared template for the four area pages. */
export function AreaPage({ content, slug, notice }: { content: Content; slug: AreaSlug; notice?: string }) {
  const area = content.areas[slug];
  const p = area.page;
  const L = content.ui.area;
  const others = Object.values(content.areas).filter((a) => a.slug !== slug);
  const steps = content.home.process.steps;

  return (
    <>
      <PageHero
        eyebrow={`${area.number} · ${area.name} — ${area.subtitle}`}
        title={p.title}
        lead={p.lead}
        notice={notice}
        aside={<PhotoPlaceholder slot={`area-${slug}-hero`} area={slug} className="aspect-[4/5] w-full max-w-md lg:ml-auto" />}
      >
        <Button href={p.closing.cta.href}>{L.request}</Button>
        <Button href="#servizi" variant="secondary">
          {L.services}
        </Button>
      </PageHero>

      {/* For whom / need / delivery */}
      <Section tone="white" labelledBy="intro-title" className="!py-16 md:!py-24">
        <h2 id="intro-title" className="sr-only">
          {area.name}
        </h2>
        <div className="container-hub grid gap-10 md:grid-cols-3 md:gap-12">
          {[
            [L.forWhom, p.audience],
            [L.need, p.need],
            [L.delivery, p.delivery],
          ].map(([label, text], i) => (
            <div key={label} data-reveal style={{ ["--reveal-i" as string]: i }} className="border-t border-earth-700/15 pt-6">
              <p className="eyebrow text-sand-700">{label}</p>
              <p className="mt-4 text-lg leading-relaxed text-earth-700">{text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Services */}
      <Section tone="cream" id="servizi" labelledBy="services-title">
        <div className="container-hub">
          <Eyebrow className="mb-6">{L.services}</Eyebrow>
          <h2 id="services-title" data-reveal className="text-h2 max-w-3xl">
            {L.servicesTitle}
          </h2>
          <div className="mt-14 space-y-14">
            {p.services.map((group) => (
              <div key={group.title} className={group.emphasis === "secondary" ? "lg:pl-[16.666%]" : ""}>
                <div className="mb-6 flex flex-wrap items-center gap-4">
                  <h3 className={`font-display ${group.emphasis === "secondary" ? "text-2xl" : "text-3xl"} font-medium text-earth-800`}>{group.title}</h3>
                  {group.badge && (
                    <span
                      className={`eyebrow rounded-full px-3 py-1.5 !text-[0.65rem] ${
                        group.emphasis === "primary" ? "bg-earth-700 text-cream" : "border border-earth-700/25 text-earth-600"
                      }`}
                    >
                      {group.badge}
                    </span>
                  )}
                </div>
                <ul className={`grid gap-4 ${group.items.length > 2 ? "md:grid-cols-2" : ""} ${group.emphasis === "secondary" ? "" : LG_COLS[Math.min(group.items.length, 4)]}`}>
                  {group.items.map((item, i) => (
                    <li
                      key={item.title}
                      data-reveal
                      style={{ ["--reveal-i" as string]: i }}
                      className={`group relative overflow-hidden rounded-md p-6 transition-shadow duration-500 hover:shadow-soft md:p-7 ${
                        group.emphasis === "secondary" ? "border border-earth-700/15 bg-transparent" : "bg-white"
                      }`}
                    >
                      <span className="font-display text-sm text-sand-700">{String(i + 1).padStart(2, "0")}</span>
                      <h4 className="mt-3 font-display text-xl font-medium text-earth-800">{item.title}</h4>
                      <p className="mt-2 text-earth-600">{item.text}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          {p.note && <p className="mt-10 text-sm text-earth-500">{p.note}</p>}
        </div>
      </Section>

      {/* Outcome */}
      <section aria-labelledby="outcome-title" className="surface-dark relative overflow-hidden bg-earth-800 py-20 text-cream md:py-28">
        <Arcs tones={ARC_TONES_DARK} corner="tl" className="pointer-events-none absolute left-0 top-0 h-80 w-auto opacity-70" />
        <div className="container-hub relative grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <Eyebrow>
              <span id="outcome-title">{L.outcome}</span>
            </Eyebrow>
          </div>
          <p data-reveal className="font-display text-[clamp(1.8rem,1.2rem+2.4vw,3.4rem)] font-light leading-tight lg:col-span-9">
            {p.outcome}
          </p>
        </div>
      </section>

      {/* Mini cycle */}
      <Section tone="white" labelledBy="cycle-title" className="!py-16 md:!py-24">
        <div className="container-hub">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <Eyebrow className="mb-6">{L.cycle}</Eyebrow>
              <h2 id="cycle-title" className="text-h3 max-w-xl">
                {L.cycleTitle}
              </h2>
            </div>
            <Link href="/come-lavoriamo" className="link-underline self-start font-semibold text-accent-700 md:self-auto">
              {content.home.process.cta.label}
            </Link>
          </div>
          <ol className="mt-10 grid gap-px overflow-hidden rounded-md bg-earth-700/10 sm:grid-cols-2 lg:grid-cols-5">
            {steps.map((s, i) => (
              <li key={s.title} data-reveal style={{ ["--reveal-i" as string]: i }} className="bg-white p-6">
                <span className="font-display text-3xl font-extralight text-sand-500">{i + 1}</span>
                <p className="mt-3 font-display text-lg font-medium text-earth-800">{s.title}</p>
                <p className="mt-1 text-sm text-earth-600">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* Partner categories */}
      <Section tone="cream" labelledBy="network-title" className="!py-16 md:!py-24">
        <div className="container-hub grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow className="mb-6">{L.partners}</Eyebrow>
            <h2 id="network-title" className="text-h3">
              {L.partnersTitle}
            </h2>
            <Link href="/come-lavoriamo#partner" className="link-underline mt-6 inline-block font-semibold text-accent-700">
              {L.partnersLink}
            </Link>
          </div>
          <ul className="flex flex-wrap content-start gap-3 lg:col-span-8">
            {p.partners.map((partner) => (
              <li key={partner} className="rounded-full border border-earth-700/20 bg-white px-5 py-3 text-earth-700">
                {partner}
              </li>
            ))}
          </ul>
        </div>
        {p.extra && (
          <div className="container-hub mt-16">
            <div className="flex flex-col gap-6 rounded-md bg-white p-8 shadow-soft md:flex-row md:items-center md:justify-between md:p-10">
              <div className="max-w-xl">
                <h2 className="font-display text-2xl font-medium text-earth-800">{p.extra.title}</h2>
                <p className="mt-2 text-earth-600">{p.extra.text}</p>
              </div>
              <Button href={p.extra.cta.href} variant="secondary" className="shrink-0">
                {p.extra.cta.label}
              </Button>
            </div>
          </div>
        )}
      </Section>

      <ClosingCta title={p.closing.title} text={p.closing.text}>
        <Button href={p.closing.cta.href}>{p.closing.cta.label}</Button>
      </ClosingCta>

      {/* Other areas */}
      <nav aria-labelledby="other-title" className="bg-sand-50 py-16 md:py-20">
        <div className="container-hub">
          <p id="other-title" className="eyebrow mb-8 text-sand-700">
            {L.otherAreas}
          </p>
          <ul className="grid gap-4 md:grid-cols-3">
            {others.map((o) => (
              <li key={o.slug}>
                <Link
                  href={`/${o.slug}`}
                  data-cursor={content.ui.common.discover}
                  className="group flex items-center gap-5 rounded-md bg-white p-6 shadow-soft transition-shadow duration-500 hover:shadow-lift"
                >
                  <AreaIcon slug={o.slug} className="size-10 text-earth-600" />
                  <span className="flex-1">
                    <span className="block font-display text-sm text-sand-700">{o.number}</span>
                    <span className="block font-display text-xl font-medium text-earth-800">{o.name}</span>
                    <span className="block text-sm text-earth-500">{o.subtitle}</span>
                  </span>
                  <ArrowUpRight aria-hidden="true" className="size-5 text-earth-500 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-700" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
      <JsonLd data={serviceJsonLd(area, content.locale)} />
    </>
  );
}
