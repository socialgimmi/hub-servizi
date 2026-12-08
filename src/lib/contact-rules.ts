/**
 * Contact form rules, dependency-free so they can ship to the browser.
 * The API route enforces the same rules with Zod (src/lib/contact-schema.ts).
 */
export const PROFILES = ["sportivo", "societa", "privato"] as const;
export const AREA_VALUES = ["mobility", "real-estate", "logistic", "experience", "non-so"] as const;
export const CITY_VALUES = ["venezia", "milano", "roma", "brianza", "altra"] as const;
export const TIMING_VALUES = ["subito", "mese", "avanti", "da-definire"] as const;

export const LIMITS = { message: [10, 3000], name: [2, 120], email: 200, phone: 40, organization: 160 } as const;
export const PHONE_RE = /^\+?[0-9 ().-]{6,24}$/;
// Pragmatic e-mail check (the server applies Zod's stricter validator).
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Fields validated at each step of the guided form. */
export const stepFields = {
  1: ["profile"],
  2: ["areas", "city", "timing", "message"],
  3: ["name", "email", "phone", "organization", "consent"],
} as const;

type Input = Partial<Record<string, unknown>>;
const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");
const inList = (list: readonly string[], v: unknown) => typeof v === "string" && list.includes(v);

/** Returns { field: true } for every invalid field among `fields` (all fields if omitted). */
export function fieldErrors(input: Input, fields?: readonly string[]) {
  const checks: Record<string, () => boolean> = {
    profile: () => inList(PROFILES, input.profile),
    areas: () => Array.isArray(input.areas) && input.areas.length > 0 && input.areas.every((a) => inList(AREA_VALUES, a)),
    city: () => !input.city || inList(CITY_VALUES, input.city),
    timing: () => !input.timing || inList(TIMING_VALUES, input.timing),
    message: () => str(input.message).length >= LIMITS.message[0] && str(input.message).length <= LIMITS.message[1],
    name: () => str(input.name).length >= LIMITS.name[0] && str(input.name).length <= LIMITS.name[1],
    email: () => EMAIL_RE.test(str(input.email)) && str(input.email).length <= LIMITS.email,
    phone: () => str(input.phone) === "" || (PHONE_RE.test(str(input.phone)) && str(input.phone).length <= LIMITS.phone),
    organization: () => str(input.organization).length <= LIMITS.organization,
    consent: () => input.consent === true,
  };
  const errors: Record<string, true> = {};
  for (const key of fields ?? Object.keys(checks)) if (checks[key] && !checks[key]()) errors[key] = true;
  return errors;
}
