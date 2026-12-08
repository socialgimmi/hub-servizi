import { headers } from "next/headers";
import { getContent } from "@/content";
import { routing, type Locale } from "@/i18n/routing";
import { NotFoundView } from "@/components/sections/pages/NotFoundView";

export default async function NotFound() {
  // next-intl stores the resolved locale in a request header
  const h = await headers();
  const requested = h.get("X-NEXT-INTL-LOCALE");
  const locale = (routing.locales as readonly string[]).includes(requested ?? "") ? (requested as Locale) : routing.defaultLocale;
  return <NotFoundView content={getContent(locale)} />;
}
