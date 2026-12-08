import type { Metadata } from "next";
import type { Locale } from "@/i18n/routing";
import { siteConfig } from "@/config/site";
import { isTranslated } from "@/content";

export const localizedPath = (locale: Locale, path: string) =>
  locale === "it" ? path : `/${locale}${path === "/" ? "" : path}`;

export const absoluteUrl = (path: string) => `${siteConfig.url}${path === "/" ? "" : path}` || siteConfig.url;

/** Per-page metadata: canonical, hreflang (only for real translations), Open Graph, robots. */
export function buildMetadata({
  locale,
  path,
  title,
  description,
  noindex = false,
  absoluteTitle = false,
}: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  noindex?: boolean;
  absoluteTitle?: boolean;
}): Metadata {
  const translated = isTranslated(locale, path);
  const itUrl = absoluteUrl(localizedPath("it", path));
  const selfUrl = absoluteUrl(localizedPath(locale, path));
  const hasEn = isTranslated("en", path);
  const index = !noindex && translated;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: translated ? selfUrl : itUrl,
      languages: hasEn ? { it: itUrl, en: absoluteUrl(localizedPath("en", path)), "x-default": itUrl } : undefined,
    },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      title,
      description,
      url: selfUrl,
      locale: locale === "it" ? "it_IT" : "en_GB",
    },
    twitter: { card: "summary_large_image", title, description },
    robots: index ? { index: true, follow: true } : { index: false, follow: true },
  };
}
