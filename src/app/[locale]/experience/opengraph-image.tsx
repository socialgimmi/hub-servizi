import { getContent } from "@/content";
import type { Locale } from "@/i18n/routing";
import { ogImage, ogSize, ogContentType } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "Hub Servizi";

export default async function Image({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const c = getContent(locale);
  return ogImage({ title: c.areas["experience"].page.title, eyebrow: `${c.areas["experience"].number} · ${c.areas["experience"].name}` });
}
