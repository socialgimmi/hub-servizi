import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["it", "en"],
  defaultLocale: "it",
  localePrefix: "as-needed",
  // No automatic redirects and no locale cookie: the site sets no cookies at all.
  localeDetection: false,
  localeCookie: false,
});

export type Locale = (typeof routing.locales)[number];
