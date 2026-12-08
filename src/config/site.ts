/**
 * Company & contact data — the ONLY place to edit them.
 * Every value marked PLACEHOLDER must be completed before going live (see HANDOFF.md).
 */
export const PLACEHOLDER = "[DA COMPLETARE]";

export const siteConfig = {
  name: "Hub Servizi",
  legalName: "HUB SERVIZI S.r.l.",
  /** Public base URL, without trailing slash. Set NEXT_PUBLIC_SITE_URL in production. */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.hubservizi.example").replace(/\/$/, ""),
  claim: "Servizi coordinati per il settore sportivo.",
  contact: {
    /** Fictitious address: replace with the real mailbox. */
    email: "info@hubservizi.example",
    phone: PLACEHOLDER,
    /** E.164 phone for tel: links, empty until known. */
    phoneHref: "",
  },
  address: {
    street: PLACEHOLDER,
    postalCode: PLACEHOLDER,
    city: "Mestre",
    province: "Venezia",
    provinceCode: "VE",
    country: "IT",
  },
  company: {
    status: "Newco in fase di costituzione",
    vatNumber: PLACEHOLDER,
    rea: PLACEHOLDER,
    shareCapital: PLACEHOLDER,
    pec: PLACEHOLDER,
  },
  /** Fill in with full URLs when the profiles exist; empty values are hidden. */
  social: {
    linkedin: "",
    instagram: "",
  },
  cities: ["Venezia", "Milano", "Roma", "Brianza"] as const,
} as const;

export const isPlaceholder = (value: string) => value === PLACEHOLDER || value === "";
