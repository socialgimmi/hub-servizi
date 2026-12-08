import type { LegalDoc } from "@/content/it/legal";
import { Eyebrow } from "@/components/ui/Section";

export function LegalPage({ doc, draftNotice, notice }: { doc: LegalDoc; draftNotice: string; notice?: string }) {
  return (
    <article aria-labelledby="page-title" className="bg-sand-50 pb-24 pt-32 md:pt-44">
      <div className="container-hub grid gap-12 lg:grid-cols-12">
        <header className="lg:col-span-4">
          <Eyebrow className="mb-8">Hub Servizi</Eyebrow>
          <h1 id="page-title" className="text-h1 text-earth-800">
            {doc.title}
          </h1>
          <p className="mt-6 text-sm text-earth-500">{doc.updated}</p>
        </header>
        <div className="max-w-3xl space-y-10 lg:col-span-8">
          {notice && <p role="note" className="rounded-sm border-l-2 border-accent-700 bg-white px-4 py-3 text-sm">{notice}</p>}
          <p role="note" className="rounded-sm border-l-2 border-accent-700 bg-accent-200/25 px-5 py-4 text-sm font-medium text-earth-800">
            {draftNotice}
          </p>
          {doc.sections.map((s) => (
            <section key={s.title}>
              <h2 className="font-display text-2xl font-medium text-earth-800">{s.title}</h2>
              <div className="mt-4 space-y-4 leading-relaxed text-earth-600">
                {s.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
