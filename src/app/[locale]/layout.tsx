import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { routing, type Locale } from "@/i18n/routing";
import { getContent } from "@/content";
import { siteConfig } from "@/config/site";
import { outfit, manrope } from "../fonts";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { RevealObserver } from "@/components/motion/RevealObserver";
import { CursorFx } from "@/components/motion/CursorFx";
import { JsonLd } from "@/components/seo/JsonLd";
import { organizationJsonLd } from "@/lib/jsonld";
import "@/styles/globals.css";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: "#F4F0EA",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  applicationName: siteConfig.name,
  title: { default: siteConfig.name, template: `%s · ${siteConfig.name}` },
  formatDetection: { telephone: false, email: false, address: false },
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const content = getContent(locale as Locale);
  const navAreas = Object.values(content.areas).map(({ slug, number, name, subtitle }) => ({ slug, number, name, subtitle }));

  return (
    <html lang={locale} className={`${outfit.variable} ${manrope.variable}`} suppressHydrationWarning>
      <head>
        {/* Marks JS as available so reveal animations can start hidden (content stays visible without JS). */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="min-h-dvh">
        <a
          href="#contenuto"
          className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-sm bg-earth-800 px-4 py-3 text-cream transition-transform focus:translate-y-0"
        >
          {content.ui.skipToContent}
        </a>
        <NextIntlClientProvider locale={locale} messages={{}}>
        <MotionProvider>
          <Header ui={content.ui} areas={navAreas} locale={locale as Locale} />
          <main id="contenuto" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer content={content} />
          <RevealObserver />
          <CursorFx />
        </MotionProvider>
        </NextIntlClientProvider>
        <JsonLd data={organizationJsonLd(locale as Locale)} />
      </body>
    </html>
  );
}
