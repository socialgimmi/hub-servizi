import { getContent } from "@/content";
import type { Locale } from "@/i18n/routing";
import { ogImage, ogSize, ogContentType } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "Hub Servizi";

export default async function Image({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const c = getContent(locale);
  return ogImage({ title: "Una società nuova, costruita attorno a un'idea semplice.", eyebrow: c.ui.nav.about });
}
