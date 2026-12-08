import { Mail, Phone, MapPin } from "lucide-react";
import { getContent } from "@/content";
import { siteConfig, isPlaceholder } from "@/config/site";
import { metadataFor, resolvePage, type PageProps } from "@/lib/page";
import { Eyebrow } from "@/components/ui/Section";
import { Arcs } from "@/components/brand/Arcs";
import { ContactForm } from "@/components/forms/ContactForm";

export const generateMetadata = metadataFor("/contatti", (locale) => {
  const { contact } = getContent(locale);
  return { title: contact.metaTitle, description: contact.metaDescription };
});

export default async function Contatti(props: PageProps) {
  const { content } = await resolvePage(props, "/contatti");
  const c = content.contact;
  const ui = content.ui.common;

  return (
    <section aria-labelledby="page-title" className="relative isolate overflow-hidden bg-sand-50 pb-20 pt-32 md:pb-32 md:pt-44">
      <Arcs className="pointer-events-none absolute bottom-0 right-0 -z-10 h-[30rem] w-auto opacity-80 md:h-[44rem]" />
      <div className="container-hub grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Eyebrow className="hero-in mb-8">{c.eyebrow}</Eyebrow>
          <h1 id="page-title" className="text-h1 text-earth-800">
            {c.title}
          </h1>
          <p className="hero-in text-lead mt-6 text-earth-600" style={{ ["--d" as string]: "0.2s" }}>
            {c.lead}
          </p>

          <h2 className="eyebrow mt-14 text-sand-700">{c.afterTitle}</h2>
          <ol className="mt-6 space-y-5">
            {c.after.map((s, i) => (
              <li key={s.title} className="grid grid-cols-[2.5rem_1fr]">
                <span className="font-display text-2xl font-extralight text-sand-500">{i + 1}</span>
                <span>
                  <span className="block font-display text-lg font-medium text-earth-800">{s.title}</span>
                  <span className="block text-earth-600">{s.text}</span>
                </span>
              </li>
            ))}
          </ol>

          <h2 className="eyebrow mt-14 text-sand-700">{c.directTitle}</h2>
          <ul className="mt-6 space-y-4 text-earth-700">
            <li className="flex items-center gap-3">
              <Mail aria-hidden="true" className="size-5 text-sand-700" strokeWidth={1.5} />
              <span className="sr-only">{ui.email}: </span>
              <a href={`mailto:${siteConfig.contact.email}`} className="link-underline font-semibold">
                {siteConfig.contact.email}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Phone aria-hidden="true" className="size-5 text-sand-700" strokeWidth={1.5} />
              <span className="sr-only">{ui.phone}: </span>
              {isPlaceholder(siteConfig.contact.phoneHref) ? (
                <span>{siteConfig.contact.phone}</span>
              ) : (
                <a href={`tel:${siteConfig.contact.phoneHref}`} className="link-underline font-semibold">
                  {siteConfig.contact.phone}
                </a>
              )}
            </li>
            <li className="flex items-center gap-3">
              <MapPin aria-hidden="true" className="size-5 text-sand-700" strokeWidth={1.5} />
              <span className="sr-only">{ui.office}: </span>
              <span>
                {siteConfig.address.street} · {siteConfig.address.city} ({siteConfig.address.province})
              </span>
            </li>
          </ul>
        </div>
        <div className="hero-in lg:col-span-7 lg:col-start-6" style={{ ["--d" as string]: "0.3s" }}>
          <ContactForm copy={content.form} areas={content.areas} locale={content.locale} variant="full" />
        </div>
      </div>
    </section>
  );
}
