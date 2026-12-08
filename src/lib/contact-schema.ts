import { z } from "zod";
import { AREA_VALUES, CITY_VALUES, LIMITS, PHONE_RE, PROFILES, TIMING_VALUES } from "./contact-rules";

// No runtime code generation: keeps the strict CSP (no unsafe-eval) free of violations.
z.config({ jitless: true });

const optionalText = (max: number) => z.string().trim().max(max).optional().default("");

/** Server-side, authoritative validation (same rules as contact-rules.ts). */
export const contactSchema = z.object({
  variant: z.enum(["full", "short"]),
  locale: z.enum(["it", "en"]),
  profile: z.enum(PROFILES),
  areas: z.array(z.enum(AREA_VALUES)).min(1).max(AREA_VALUES.length),
  city: z.union([z.enum(CITY_VALUES), z.literal("")]).optional().default(""),
  timing: z.union([z.enum(TIMING_VALUES), z.literal("")]).optional().default(""),
  message: z.string().trim().min(LIMITS.message[0]).max(LIMITS.message[1]),
  name: z.string().trim().min(LIMITS.name[0]).max(LIMITS.name[1]),
  email: z.email().trim().max(LIMITS.email),
  phone: optionalText(LIMITS.phone).refine((v) => v === "" || PHONE_RE.test(v), { message: "phone" }),
  organization: optionalText(LIMITS.organization),
  consent: z.literal(true),
});

export type ContactData = z.output<typeof contactSchema>;
