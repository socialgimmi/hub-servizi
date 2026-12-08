import { Link } from "@/i18n/navigation";
import { Logo } from "@/components/brand/Logo";
import { Arcs, ARC_TONES_DARK } from "@/components/brand/Arcs";
import { siteConfig, isPlaceholder } from "@/config/site";
import type { Content } from "@/content/types";

export function Footer({ content }: { content: Content }) {
  const { ui, areas } = content;
  const f = ui.footer;
  const year = new Date().getFullYear();
  const social = Object.entries(siteConfig.social).filter(([, url]) => url);

  return (
    <footer className="surface-dark relative overflow-hidden bg-earth-900 text-sand-300">
      <Arcs tones={ARC_TONES_DARK} className="pointer-events-none absolute -bottom-px right-0 h-72 w-auto opacity-60 md:h-96" />
      <div className="container-hub relative py-16 md:py-24">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo tone="cream" width={132} alt="Hub Servizi" />
            <p className="mt-8 max-w-xs font-display text-2xl font-light leading-snug text-cream">{f.claim}</p>
            <p className="eyebrow mt-6 text-sand-400">{f.status}</p>
          </div>

          <nav aria-label={f.areas} className="lg:col-span-2">
            <h2 className="eyebrow mb-5 text-sand-400">{f.areas}</h2>
            <ul className="space-y-3">
              {Object.values(areas).map((a) => (
                <li key={a.slug}>
                  <Link href={`/${a.slug}`} className="link-underline text-cream">
                    {a.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={f.company} className="lg:col-span-2">
            <h2 className="eyebrow mb-5 text-sand-400">{f.company}</h2>
            <ul className="space-y-3">
              <li>
                <Link href="/come-lavoriamo" className="link-underline text-cream">
                  {ui.nav.process}
                </Link>
              </li>
              <li>
                <Link href="/chi-siamo" className="link-underline text-cream">
                  {ui.nav.about}
                </Link>
              </li>
              <li>
                <Link href="/contatti" className="link-underline text-cream">
                  {ui.nav.cta}
                </Link>
              </li>
            </ul>
          </nav>

          <div className="lg:col-span-4">
            <h2 className="eyebrow mb-5 text-sand-400">{f.contacts}</h2>
            <dl className="space-y-4">
              <div>
                <dt className="text-sm text-sand-400">{ui.common.email}</dt>
                <dd>
                  <a href={`mailto:${siteConfig.contact.email}`} className="link-underline text-cream">
                    {siteConfig.contact.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-sm text-sand-400">{ui.common.phone}</dt>
                <dd className="text-cream">
                  {isPlaceholder(siteConfig.contact.phoneHref) ? (
                    siteConfig.contact.phone
                  ) : (
                    <a href={`tel:${siteConfig.contact.phoneHref}`} className="link-underline">
                      {siteConfig.contact.phone}
                    </a>
                  )}
                </dd>
              </div>
              <div>
                <dt className="text-sm text-sand-400">{f.office}</dt>
                <dd className="text-cream">
                  {siteConfig.address.street} · {siteConfig.address.city} ({siteConfig.address.province})
                </dd>
              </div>
            </dl>
            {social.length > 0 && (
              <ul className="mt-6 flex gap-4">
                {social.map(([name, url]) => (
                  <li key={name}>
                    <a href={url} className="link-underline capitalize text-cream" rel="noopener noreferrer" target="_blank">
                      {name}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-6 border-t border-cream/10 pt-8 text-sm md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {siteConfig.legalName} · P. IVA {siteConfig.company.vatNumber}. {f.rights}
          </p>
          <nav aria-label={f.legal}>
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              <li>
                <Link href="/privacy" className="link-underline">
                  {f.privacy}
                </Link>
              </li>
              <li>
                <Link href="/cookie" className="link-underline">
                  {f.cookie}
                </Link>
              </li>
              <li>
                <Link href="/note-legali" className="link-underline">
                  {f.notes}
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
