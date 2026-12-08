export type AreaSlug = "mobility" | "real-estate" | "logistic" | "experience";
export type ProfileId = "sportivo" | "societa" | "privato";

export interface Cta {
  label: string;
  href: string;
}

export interface AreaServiceGroup {
  title: string;
  /** Hierarchy from the company profile, e.g. "Focus principale", "Servizio complementare". */
  badge?: string;
  emphasis?: "primary" | "secondary";
  items: { title: string; text: string }[];
}

export interface Area {
  slug: AreaSlug;
  number: string;
  name: string;
  subtitle: string;
  /** Short line used on cards and menus. */
  summary: string;
  /** Who the area is for, short form for cards. */
  audienceShort: string;
  /** Service names shown on the interactive card. */
  highlights: string[];
  cta: string;
  page: {
    metaTitle: string;
    metaDescription: string;
    title: string;
    lead: string;
    audience: string;
    need: string;
    delivery: string;
    services: AreaServiceGroup[];
    outcome: string;
    note?: string;
    partners: string[];
    extra?: { title: string; text: string; cta: Cta };
    closing: { title: string; text: string; cta: Cta };
  };
}

export interface Profile {
  id: ProfileId;
  label: string;
  areas: AreaSlug[];
  headline: string;
  points: string[];
  outcome: string;
  cta: Cta;
}

export interface Step {
  title: string;
  text: string;
  detail: string;
}

export interface Ui {
  skipToContent: string;
  nav: {
    areas: string;
    areasMenu: string;
    process: string;
    about: string;
    contact: string;
    cta: string;
    openMenu: string;
    closeMenu: string;
    home: string;
    mainLabel: string;
    language: string;
  };
  footer: {
    claim: string;
    explore: string;
    areas: string;
    company: string;
    contacts: string;
    legal: string;
    privacy: string;
    cookie: string;
    notes: string;
    office: string;
    rights: string;
    status: string;
  };
  common: {
    discover: string;
    back: string;
    readMore: string;
    step: string;
    of: string;
    notTranslated: string;
    draftLegal: string;
    email: string;
    phone: string;
    office: string;
  };
  notFound: { label: string; title: string; text: string; home: string; areas: string };
  area: {
    forWhom: string;
    need: string;
    delivery: string;
    services: string;
    servicesTitle: string;
    outcome: string;
    cycle: string;
    cycleTitle: string;
    partners: string;
    partnersTitle: string;
    partnersLink: string;
    otherAreas: string;
    request: string;
  };
}

export interface FormCopy {
  steps: { profile: string; need: string; details: string };
  profileQuestion: string;
  profileOptions: Record<ProfileId, { label: string; hint: string }>;
  areasQuestion: string;
  areasHint: string;
  areaUnsure: string;
  cityLabel: string;
  cityOther: string;
  timingLabel: string;
  timingOptions: { value: string; label: string }[];
  messageLabel: string;
  messagePlaceholder: string;
  nameLabel: string;
  emailLabel: string;
  phoneLabel: string;
  organizationLabel: string;
  optional: string;
  consent: string;
  consentLink: string;
  next: string;
  back: string;
  submit: string;
  sending: string;
  successTitle: string;
  successText: string;
  successAgain: string;
  errorGeneric: string;
  errorRate: string;
  errors: Record<string, string>;
  shortTitle: string;
  areaLabel: string;
  areaPlaceholder: string;
  profileLabel: string;
  profilePlaceholder: string;
  required: string;
}

export interface Content {
  locale: "it" | "en";
  ui: Ui;
  form: FormCopy;
  areas: Record<AreaSlug, Area>;
  home: {
    metaTitle: string;
    metaDescription: string;
    hero: {
      eyebrow: string;
      titleLight: string;
      titleStrong: string;
      lead: string;
      primary: Cta;
      secondary: Cta;
      facts: { value: string; label: string }[];
    };
    single: {
      eyebrow: string;
      title: string;
      lead: string;
      points: { title: string; text: string }[];
    };
    areas: { eyebrow: string; title: string; lead: string; tapHint: string };
    profiles: { eyebrow: string; title: string; lead: string; outcomeLabel: string; items: Profile[] };
    process: { eyebrow: string; title: string; lead: string; steps: Step[]; cta: Cta };
    partners: {
      eyebrow: string;
      title: string;
      lead: string;
      items: { title: string; text: string }[];
      cta: Cta;
    };
    presence: {
      eyebrow: string;
      title: string;
      lead: string;
      hq: string;
      expansion: string;
      cities: { name: string; note: string }[];
      mapLabel: string;
    };
    final: { eyebrow: string; title: string; lead: string };
  };
  contact: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    title: string;
    lead: string;
    afterTitle: string;
    after: { title: string; text: string }[];
    directTitle: string;
  };
}
