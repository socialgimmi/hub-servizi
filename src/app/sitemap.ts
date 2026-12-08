import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { isTranslated } from "@/content";
import { absoluteUrl, localizedPath } from "@/lib/seo";

const PATHS = [
  { path: "/", priority: 1 },
  { path: "/mobility", priority: 0.9 },
  { path: "/real-estate", priority: 0.9 },
  { path: "/logistic", priority: 0.9 },
  { path: "/experience", priority: 0.9 },
  { path: "/come-lavoriamo", priority: 0.7 },
  { path: "/chi-siamo", priority: 0.6 },
  { path: "/contatti", priority: 0.8 },
  { path: "/privacy", priority: 0.2 },
  { path: "/cookie", priority: 0.2 },
  { path: "/note-legali", priority: 0.2 },
];

// Only real translations are listed; /brand is intentionally excluded.
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return PATHS.flatMap(({ path, priority }) =>
    routing.locales
      .filter((l) => isTranslated(l, path))
      .map((locale) => ({
        url: absoluteUrl(localizedPath(locale, path)),
        lastModified: now,
        priority,
        alternates: isTranslated("en", path)
          ? { languages: { it: absoluteUrl(localizedPath("it", path)), en: absoluteUrl(localizedPath("en", path)) } }
          : undefined,
      })),
  );
}
