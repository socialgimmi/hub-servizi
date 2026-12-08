import type { Metadata } from "next";
import { Download } from "lucide-react";
import { setRequestLocale } from "next-intl/server";
import type { PageProps } from "@/lib/page";
import { colors, contrastPairs, fonts, motion, radius } from "@/design/tokens";
import { Arcs, ARC_TONES_DARK } from "@/components/brand/Arcs";
import { Logo } from "@/components/brand/Logo";
import { Eyebrow } from "@/components/ui/Section";
import { AreaIcon } from "@/components/illustrations/AreaIcon";
import { HeroArcs } from "@/components/sections/home/HeroArcs";

export const metadata: Metadata = {
  title: "Brand — Linee guida dell'identità visiva",
  description: "Logo, palette, tipografia e motivo grafico di Hub Servizi.",
  robots: { index: false, follow: false },
};

const rgb = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  return `${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}`;
};
const lookup = (key: string) => {
  const [group, step] = key.split(".");
  const g = colors[group as keyof typeof colors];
  return typeof g === "string" ? g : (g as Record<string, string>)[step];
};
const isDark = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  return ((n >> 16) & 255) * 0.299 + ((n >> 8) & 255) * 0.587 + (n & 255) * 0.114 < 150;
};

const logos = [
  { file: "hub-servizi-logo.svg", label: "Logo principale (taupe)", bg: "bg-white", tone: "sand" as const },
  { file: "hub-servizi-logo-dark.svg", label: "Monocromatico scuro", bg: "bg-cream", tone: "earth" as const },
  { file: "hub-servizi-logo-light.svg", label: "Monocromatico chiaro", bg: "bg-earth-700", tone: "cream" as const },
];

function Block({ id, eyebrow, title, children }: { id: string; eyebrow: string; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="border-t border-earth-700/10 py-16 md:py-24">
      <div className="container-hub">
        <Eyebrow className="mb-4">{eyebrow}</Eyebrow>
        <h2 id={id} className="text-h2 mb-12">
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}

const dl = "inline-flex items-center gap-2 rounded-sm border border-earth-700/20 px-3 py-2 text-sm font-semibold text-earth-700 hover:border-earth-700";

export default async function BrandPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="bg-sand-50">
      <section aria-labelledby="page-title" className="relative isolate overflow-hidden pb-16 pt-32 md:pt-44">
        <HeroArcs className="pointer-events-none absolute bottom-0 right-0 -z-10 h-[60vh] w-auto" />
        <div className="container-hub">
          <Eyebrow className="mb-8">Brand book · uso interno</Eyebrow>
          <h1 id="page-title" className="text-h1 max-w-3xl text-earth-800">
            L&apos;identità Hub Servizi, pronta all&apos;uso.
          </h1>
          <p className="text-lead mt-6 max-w-2xl text-earth-600">
            Logo, colori, caratteri e motivo grafico per mantenere l&apos;identità riconoscibile e coerente in ogni materiale
            commerciale e digitale. Pagina non indicizzata.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a className={dl} href="/brand/tokens.css" download>
              <Download aria-hidden="true" className="size-4" /> tokens.css
            </a>
            <a className={dl} href="/brand/tokens.json" download>
              <Download aria-hidden="true" className="size-4" /> tokens.json
            </a>
          </div>
        </div>
      </section>

      <Block id="b-logo" eyebrow="01 · Logo" title="Il wordmark e le sue varianti.">
        <div className="grid gap-4 md:grid-cols-3">
          {logos.map((l) => (
            <figure key={l.file} className="overflow-hidden rounded-md shadow-soft">
              <div className={`flex aspect-[4/3] items-center justify-center ${l.bg}`}>
                <Logo tone={l.tone} width={180} alt={l.label} />
              </div>
              <figcaption className="flex items-center justify-between gap-3 bg-white p-4 text-sm">
                <span>{l.label}</span>
                <a className={dl} href={`/brand/${l.file}`} download>
                  <Download aria-hidden="true" className="size-4" /> SVG
                </a>
              </figcaption>
            </figure>
          ))}
          <figure className="overflow-hidden rounded-md shadow-soft">
            <div className="flex aspect-[4/3] items-center justify-center bg-white">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/hub-mark.svg" alt="Simbolo hub" width={150} height={72} />
            </div>
            <figcaption className="flex items-center justify-between gap-3 bg-white p-4 text-sm">
              <span>Simbolo (solo &ldquo;hub&rdquo;)</span>
              <a className={dl} href="/brand/hub-mark.svg" download>
                <Download aria-hidden="true" className="size-4" /> SVG
              </a>
            </figcaption>
          </figure>
          <figure className="overflow-hidden rounded-md shadow-soft">
            <div className="flex aspect-[4/3] items-center justify-center gap-6 bg-cream">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/favicon.svg" alt="Favicon" width={96} height={96} />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/favicon.svg" alt="" width={32} height={32} />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/favicon.svg" alt="" width={16} height={16} />
            </div>
            <figcaption className="flex items-center justify-between gap-3 bg-white p-4 text-sm">
              <span>Favicon / app icon</span>
              <a className={dl} href="/brand/favicon.svg" download>
                <Download aria-hidden="true" className="size-4" /> SVG
              </a>
            </figcaption>
          </figure>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          <div>
            <h3 className="text-h3 mb-4">Regole d&apos;uso</h3>
            <ul className="space-y-2 text-earth-600">
              <li>Area di rispetto: su ogni lato, almeno metà dell&apos;altezza della &ldquo;h&rdquo;.</li>
              <li>Dimensione minima: 80 px di larghezza a schermo, 25 mm in stampa. Sotto, usa il simbolo.</li>
              <li>Su fondi chiari: versione taupe o marrone. Su fondi scuri o foto: versione chiara.</li>
              <li>La scritta &ldquo;s e r v i z i&rdquo; mantiene sempre la spaziatura ampia originale.</li>
            </ul>
          </div>
          <div>
            <h3 className="text-h3 mb-4">Da evitare</h3>
            <ul className="space-y-2 text-earth-600">
              <li>Deformare, ruotare o ridisegnare il wordmark.</li>
              <li>Colori fuori palette, gradienti, ombre o contorni.</li>
              <li>Fondi fotografici che riducono la leggibilità.</li>
              <li>Comporre il logo con altri marchi senza spazio di rispetto.</li>
            </ul>
          </div>
        </div>
      </Block>

      <Block id="b-color" eyebrow="02 · Colore" title="Sabbia, terra e un solo accento.">
        {(["sand", "earth", "accent"] as const).map((group) => (
          <div key={group} className="mb-10">
            <h3 className="eyebrow mb-4 text-sand-700">
              {group === "sand" ? "Sabbia / taupe (logo e archi)" : group === "earth" ? "Terra / marrone (testi e blocchi scuri)" : "Accento rame (CTA e stati attivi)"}
            </h3>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
              {Object.entries(colors[group]).map(([step, hex]) => (
                <li key={step} className="overflow-hidden rounded-md bg-white shadow-soft">
                  <div className={`flex h-24 items-end p-3 text-xs font-bold ${isDark(hex) ? "text-cream" : "text-earth-800"}`} style={{ background: hex }}>
                    {group}-{step}
                  </div>
                  <div className="p-3 text-xs leading-relaxed text-earth-600">
                    <span className="block font-semibold text-earth-800">{hex}</span>
                    RGB {rgb(hex)}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {(["cream", "white"] as const).map((k) => (
            <li key={k} className="overflow-hidden rounded-md bg-white shadow-soft">
              <div className="flex h-24 items-end border-b border-earth-700/10 p-3 text-xs font-bold text-earth-800" style={{ background: colors[k] }}>
                {k}
              </div>
              <div className="p-3 text-xs text-earth-600">
                <span className="block font-semibold text-earth-800">{colors[k]}</span>RGB {rgb(colors[k])}
              </div>
            </li>
          ))}
        </ul>
        <h3 className="text-h3 mb-6 mt-14">Abbinamenti approvati (WCAG 2.2 AA)</h3>
        <ul className="grid gap-3 md:grid-cols-3">
          {contrastPairs.map((p) => (
            <li key={p.fg + p.bg} className="flex items-center gap-4 rounded-md p-4 shadow-soft" style={{ background: lookup(p.bg) }}>
              <span className="font-display text-3xl font-medium" style={{ color: lookup(p.fg) }}>
                Aa
              </span>
              <span className="text-xs leading-relaxed" style={{ color: lookup(p.fg) }}>
                <strong className="block">{p.ratio.toFixed(2)}:1</strong>
                {p.fg} su {p.bg}
                <span className="block opacity-90">{p.use}</span>
              </span>
            </li>
          ))}
        </ul>
      </Block>

      <Block id="b-type" eyebrow="03 · Tipografia" title="Due famiglie, toni contrastati.">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-md bg-white p-8 shadow-soft">
            <p className="eyebrow text-sand-700">{fonts.display.family} · {fonts.display.role}</p>
            <p className="text-display mt-6 text-earth-800">Aa</p>
            <p className="mt-6 font-display text-3xl font-light">Servizi coordinati</p>
            <p className="font-display text-3xl font-medium">per il settore sportivo.</p>
            <p className="mt-4 text-sm text-earth-500">Pesi {fonts.display.weights}. Titoli 300 con parole chiave 500; tracking negativo sui grandi corpi.</p>
          </div>
          <div className="rounded-md bg-white p-8 shadow-soft">
            <p className="eyebrow text-sand-700">{fonts.body.family} · {fonts.body.role}</p>
            <p className="mt-6 font-sans text-[5rem] font-light leading-none text-earth-800">Aa</p>
            <p className="mt-6 text-lg">Un solo referente per auto, casa, logistica ed esperienze. Testo corrente 16–18 px, interlinea 1,6.</p>
            <p className="eyebrow mt-6 text-earth-700">Label in maiuscoletto spaziato 0,3 em</p>
            <p className="mt-4 text-sm text-earth-500">Pesi {fonts.body.weights}. Font self-hosted, licenza SIL Open Font License.</p>
          </div>
        </div>
      </Block>

      <Block id="b-motif" eyebrow="04 · Motivo grafico" title="Gli archi concentrici.">
        <p className="mb-10 max-w-2xl text-earth-600">
          Quarti di cerchio concentrici in toni sabbia, dal più scuro all&apos;interno al più chiaro all&apos;esterno, ancorati a un angolo. Si
          usano come sfondo, separatore e segno di movimento; non si sovrappongono al testo riducendone il contrasto.
        </p>
        <div className="grid gap-4 md:grid-cols-4">
          {(["br", "bl", "tr", "tl"] as const).map((c) => (
            <div key={c} className="aspect-square overflow-hidden rounded-md bg-white shadow-soft">
              <Arcs corner={c} className="h-full w-full" />
            </div>
          ))}
          <div className="aspect-square overflow-hidden rounded-md bg-earth-700 md:col-span-2">
            <Arcs tones={ARC_TONES_DARK} className="h-full w-full" preserve="xMaxYMax slice" />
          </div>
          <div className="flex aspect-square items-center justify-center gap-4 rounded-md bg-white text-earth-600 shadow-soft md:col-span-2">
            {(["mobility", "real-estate", "logistic", "experience"] as const).map((s) => (
              <AreaIcon key={s} slug={s} className="size-14" />
            ))}
          </div>
        </div>
      </Block>

      <Block id="b-tokens" eyebrow="05 · Token" title="Raggi, ombre e movimento.">
        <dl className="grid gap-6 text-sm md:grid-cols-3">
          <div className="rounded-md bg-white p-6 shadow-soft">
            <dt className="eyebrow text-sand-700">Raggi</dt>
            <dd className="mt-3 space-y-1">
              {Object.entries(radius).map(([k, v]) => (
                <span key={k} className="block">
                  {k}: {v}
                </span>
              ))}
            </dd>
          </div>
          <div className="rounded-md bg-white p-6 shadow-soft">
            <dt className="eyebrow text-sand-700">Movimento</dt>
            <dd className="mt-3 space-y-1">
              <span className="block">Easing: {motion.easeCss}</span>
              <span className="block">
                Durate: {motion.duration.fast * 1000} / {motion.duration.base * 1000} / {motion.duration.slow * 1000} ms
              </span>
              <span className="block">Stagger: {motion.stagger * 1000} ms</span>
              <span className="block">Tutto si disattiva con prefers-reduced-motion.</span>
            </dd>
          </div>
          <div className="rounded-md bg-white p-6 shadow-soft">
            <dt className="eyebrow text-sand-700">File</dt>
            <dd className="mt-3 space-y-1">
              <span className="block">Fonte unica: src/design/tokens.ts</span>
              <span className="block">Rigenera con: npm run tokens</span>
            </dd>
          </div>
        </dl>
      </Block>
    </div>
  );
}
