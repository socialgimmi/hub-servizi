import { z } from "zod";

export const PROFILES = ["sportivo", "societa", "privato"] as const;
export const AREA_VALUES = ["mobility", "real-estate", "logistic", "experience", "non-so"] as const;
export const CITY_VALUES = ["venezia", "milano", "roma", "brianza", "altra"] as const;
export const TIMING_VALUES = ["subito", "mese", "avanti", "da-definire"] as const;

const optionalText = (max: number) => z.string().trim().max(max).optional().default("");

/** Shared by the client (step validation) and the API route (authoritative validation). */
export const contactSchema = z.object({
  variant: z.enum(["full", "short"]),
  locale: z.enum(["it", "en"]),
  profile: z.enum(PROFILES),
  areas: z.array(z.enum(AREA_VALUES)).min(1).max(AREA_VALUES.length),
  city: z.union([z.enum(CITY_VALUES), z.literal("")]).optional().default(""),
  timing: z.union([z.enum(TIMING_VALUES), z.literal("")]).optional().default(""),
  message: z.string().trim().min(10).max(3000),
  name: z.string().trim().min(2).max(120),
  email: z.email().trim().max(200),
  phone: optionalText(40).refine((v) => v === "" || /^\+?[0-9 ().-]{6,24}$/.test(v), { message: "phone" }),
  organization: optionalText(160),
  consent: z.literal(true),
});

export type ContactInput = z.input<typeof contactSchema>;
export type ContactData = z.output<typeof contactSchema>;

/** Fields validated at each step of the guided form. */
export const stepFields = {
  1: ["profile"],
  2: ["areas", "city", "timing", "message"],
  3: ["name", "email", "phone", "organization", "consent"],
} as const;

/** Returns { field: true } for every invalid field (copy is chosen by the UI). */
export function fieldErrors(input: unknown, fields?: readonly string[]) {
  const result = contactSchema.safeParse(input);
  const errors: Record<string, true> = {};
  if (result.success) return errors;
  for (const issue of result.error.issues) {
    const key = String(issue.path[0] ?? "");
    if (!fields || fields.includes(key)) errors[key] = true;
  }
  return errors;
}
