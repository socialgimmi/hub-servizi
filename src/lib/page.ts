import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { getContent, isTranslated } from "@/content";
import { buildMetadata } from "./seo";

export type PageProps = { params: Promise<{ locale: Locale }> };

/** Resolves locale + content for a page and the "not translated yet" notice. */
export async function resolvePage(props: PageProps, path: string) {
  const { locale } = await props.params;
  setRequestLocale(locale);
  const content = getContent(locale);
  const notice = isTranslated(locale, path) ? undefined : content.ui.common.notTranslated || undefined;
  return { locale, content, notice };
}

export function metadataFor(path: string, pick: (locale: Locale) => { title: string; description: string; noindex?: boolean }) {
  return async ({ params }: PageProps): Promise<Metadata> => {
    const { locale } = await params;
    const { title, description, noindex } = pick(locale);
    return buildMetadata({ locale, path, title, description, noindex });
  };
}
