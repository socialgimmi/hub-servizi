import type { Locale } from "@/i18n/routing";
import { siteConfig, isPlaceholder } from "@/config/site";
import type { Area } from "@/content/types";
import { absoluteUrl, localizedPath } from "./seo";

const orgId = `${siteConfig.url}/#organization`;

const address = () => ({
  "@type": "PostalAddress",
  ...(isPlaceholder(siteConfig.address.street) ? {} : { streetAddress: siteConfig.address.street }),
  ...(isPlaceholder(siteConfig.address.postalCode) ? {} : { postalCode: siteConfig.address.postalCode }),
  addressLocality: siteConfig.address.city,
  addressRegion: siteConfig.address.provinceCode,
  addressCountry: siteConfig.address.country,
});

/** Organization + LocalBusiness. Placeholder values are omitted until they are filled in. */
export function organizationJsonLd(locale: Locale) {
  const sameAs = Object.values(siteConfig.social).filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": orgId,
        name: siteConfig.legalName,
        alternateName: siteConfig.name,
        url: siteConfig.url,
        logo: `${siteConfig.url}/brand/hub-servizi-logo.svg`,
        email: siteConfig.contact.email,
        ...(isPlaceholder(siteConfig.contact.phoneHref) ? {} : { telephone: siteConfig.contact.phoneHref }),
        ...(isPlaceholder(siteConfig.company.vatNumber) ? {} : { vatID: siteConfig.company.vatNumber }),
        address: address(),
        ...(sameAs.length ? { sameAs } : {}),
      },
      {
        "@type": "LocalBusiness",
        "@id": `${siteConfig.url}/#business`,
        name: siteConfig.name,
        parentOrganization: { "@id": orgId },
        url: absoluteUrl(localizedPath(locale, "/")),
        image: `${siteConfig.url}/brand/hub-servizi-logo.svg`,
        email: siteConfig.contact.email,
        address: address(),
        areaServed: siteConfig.cities.map((name) => ({ "@type": "Place", name })),
      },
    ],
  };
}

export function serviceJsonLd(area: Area, locale: Locale) {
  const url = absoluteUrl(localizedPath(locale, `/${area.slug}`));
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: `${area.name} — ${area.subtitle}`,
        serviceType: area.subtitle,
        description: area.page.metaDescription,
        url,
        provider: { "@id": orgId },
        areaServed: { "@type": "Country", name: "Italia" },
        audience: { "@type": "Audience", audienceType: area.audienceShort },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: area.name,
          itemListElement: area.page.services.flatMap((g) =>
            g.items.map((i) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: i.title } })),
          ),
        },
      },
      breadcrumbJsonLd(locale, [{ name: area.name, path: `/${area.slug}` }]),
    ],
  };
}

export function breadcrumbJsonLd(locale: Locale, items: { name: string; path: string }[]) {
  const all = [{ name: "Home", path: "/" }, ...items];
  return {
    "@type": "BreadcrumbList",
    itemListElement: all.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: absoluteUrl(localizedPath(locale, it.path)),
    })),
  };
}

export function faqJsonLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })),
  };
}
