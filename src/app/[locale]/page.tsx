import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { getContent } from "@/content";
import { buildMetadata } from "@/lib/seo";
import { Hero } from "@/components/sections/home/Hero";
import { AreasGrid } from "@/components/sections/home/AreasGrid";
import { SingleContact, Profiles, Process, Partners, Presence, FinalCta } from "@/components/sections/home/HomeSections";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const { home } = getContent(locale);
  return buildMetadata({ locale, path: "/", title: home.metaTitle, description: home.metaDescription, absoluteTitle: true });
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const content = getContent(locale);
  const { home } = content;

  return (
    <>
      <Hero hero={home.hero} />
      <SingleContact data={home.single} />
      <AreasGrid content={content} />
      <Profiles content={content} />
      <Process content={content} />
      <Partners data={home.partners} />
      <Presence data={home.presence} />
      <FinalCta content={content} />
    </>
  );
}
