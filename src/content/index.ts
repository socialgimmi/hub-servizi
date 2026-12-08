import type { Locale } from "@/i18n/routing";
import type { Content } from "./types";
import { it } from "./it";
import { en } from "./en";

const byLocale: Record<Locale, Content> = { it, en };

export const getContent = (locale: Locale): Content => byLocale[locale] ?? it;

/** Paths (without locale prefix) that have a real translation, per locale. */
export const translatedPaths: Record<Locale, "all" | string[]> = {
  it: "all",
  en: ["/", "/experience", "/contatti"],
};

export const isTranslated = (locale: Locale, path: string) => {
  const list = translatedPaths[locale];
  return list === "all" || list.includes(path);
};

export type { Content } from "./types";
