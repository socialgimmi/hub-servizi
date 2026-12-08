"use client";

import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { AnimatePresence, m } from "motion/react";
import { ArrowLeft, ArrowRight, Check, Loader2 } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { buttonClasses } from "@/components/ui/Button";
import { motion as tokens, colors } from "@/design/tokens";
import { ARC_TONES } from "@/components/brand/Arcs";
import { fieldErrors, stepFields, AREA_VALUES, CITY_VALUES, PROFILES } from "@/lib/contact-schema";
import type { Area, AreaSlug, FormCopy, ProfileId } from "@/content/types";

type Status = "idle" | "submitting" | "success" | "error";

interface State {
  profile: ProfileId | "";
  areas: string[];
  city: string;
  timing: string;
  message: string;
  name: string;
  email: string;
  phone: string;
  organization: string;
  consent: boolean;
  website: string;
}

const initial: State = {
  profile: "",
  areas: [],
  city: "",
  timing: "",
  message: "",
  name: "",
  email: "",
  phone: "",
  organization: "",
  consent: false,
  website: "",
};

const cities: Record<(typeof CITY_VALUES)[number], string> = {
  venezia: "Venezia / Mestre",
  milano: "Milano",
  roma: "Roma",
  brianza: "Brianza",
  altra: "",
};

export const PROFILE_EVENT = "hub:profile";

const inputCls =
  "w-full rounded-sm border border-earth-700/25 bg-white px-4 py-3 text-base text-earth-800 placeholder:text-earth-400 transition-colors duration-200 hover:border-earth-700/50 focus:border-accent-700 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-0 aria-[invalid=true]:border-accent-700 aria-[invalid=true]:bg-accent-200/10";

function Field({
  id,
  label,
  error,
  hint,
  optional,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  optional?: string;
  children: ReactNode;
}) {
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="flex items-baseline justify-between gap-4 text-sm font-semibold text-earth-700">
        {label}
        {optional && <span className="text-xs font-normal text-earth-500">{optional}</span>}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="text-sm text-earth-500">
          {hint}
        </p>
      )}
      <ErrorText id={`${id}-error`} text={error} />
    </div>
  );
}

function ErrorText({ id, text }: { id: string; text?: string }) {
  return (
    <AnimatePresence initial={false}>
      {text && (
        <m.p
          id={id}
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: tokens.duration.fast }}
          className="text-sm font-medium text-accent-700"
        >
          {text}
        </m.p>
      )}
    </AnimatePresence>
  );
}

function SuccessMark() {
  return (
    <svg viewBox="0 0 120 120" className="size-28" aria-hidden="true">
      {ARC_TONES.slice(0, 3).map((tone, i) => (
        <m.circle
          key={tone}
          cx="60"
          cy="60"
          r={54 - i * 12}
          fill="none"
          stroke={tone}
          strokeWidth="7"
          initial={{ pathLength: 0, rotate: -90 }}
          animate={{ pathLength: 1, rotate: -90 }}
          transition={{ duration: 0.7, delay: i * 0.12, ease: tokens.ease }}
          style={{ originX: "60px", originY: "60px" }}
        />
      ))}
      <m.path
        d="M44 61 l11 11 l22 -24"
        fill="none"
        stroke={colors.accent[700]}
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.45, delay: 0.55, ease: tokens.ease }}
      />
    </svg>
  );
}

export function ContactForm({
  copy,
  areas,
  locale,
  variant = "full",
}: {
  copy: FormCopy;
  areas: Record<AreaSlug, Area>;
  locale: "it" | "en";
  variant?: "full" | "short";
}) {
  const uid = useId();
  const id = (name: string) => `${uid}-${name}`;
  const [state, setState] = useState<State>(initial);
  const [step, setStep] = useState(1);
  const [dir, setDir] = useState(1);
  const [errors, setErrors] = useState<Record<string, true>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState("");
  const startedAt = useRef(Date.now());
  const formRef = useRef<HTMLFormElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const stepChanged = useRef(false);

  const set = <K extends keyof State>(key: K, value: State[K]) => {
    setState((s) => ({ ...s, [key]: value }));
    if (errors[key]) setErrors((e) => Object.fromEntries(Object.entries(e).filter(([k]) => k !== key)) as Record<string, true>);
  };

  // Prefill from ?profilo=…&area=… and from the profile selector on the home page
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const p = params.get("profilo");
    const a = params.get("area");
    setState((s) => ({
      ...s,
      profile: (PROFILES as readonly string[]).includes(p ?? "") ? (p as ProfileId) : s.profile,
      areas: (AREA_VALUES as readonly string[]).includes(a ?? "") ? [a as string] : s.areas,
    }));
    const onProfile = (e: Event) => {
      const detail = (e as CustomEvent<ProfileId>).detail;
      if ((PROFILES as readonly string[]).includes(detail)) setState((s) => ({ ...s, profile: detail }));
    };
    window.addEventListener(PROFILE_EVENT, onProfile);
    return () => window.removeEventListener(PROFILE_EVENT, onProfile);
  }, []);

  // Move focus to the step heading after a step change (not on first render)
  useEffect(() => {
    if (stepChanged.current) headingRef.current?.focus();
  }, [step, status]);

  const payload = () => ({
    variant,
    locale,
    profile: state.profile,
    areas: state.areas,
    city: state.city,
    timing: state.timing,
    message: state.message,
    name: state.name,
    email: state.email,
    phone: state.phone,
    organization: state.organization,
    consent: state.consent,
  });

  const focusFirstError = (errs: Record<string, true>) => {
    const first = Object.keys(errs)[0];
    if (!first) return;
    requestAnimationFrame(() => {
      const el = formRef.current?.querySelector<HTMLElement>(`[data-field="${first}"]`);
      el?.focus();
    });
  };

  const validate = (fields: readonly string[]) => {
    const errs = fieldErrors(payload(), fields);
    setErrors(errs);
    focusFirstError(errs);
    return Object.keys(errs).length === 0;
  };

  const goTo = (next: number) => {
    stepChanged.current = true;
    setDir(next > step ? 1 : -1);
    setStep(next);
  };

  const submit = async () => {
    const all = variant === "full" ? [...stepFields[1], ...stepFields[2], ...stepFields[3]] : ["profile", "areas", "message", "name", "email", "consent"];
    if (!validate(all)) return;
    setStatus("submitting");
    setServerError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload(), website: state.website, startedAt: startedAt.current }),
      });
      if (res.ok) {
        stepChanged.current = true;
        setStatus("success");
        return;
      }
      const data = (await res.json().catch(() => ({}))) as { error?: string; fields?: string[] };
      if (data.error === "validation" && data.fields) {
        const errs = Object.fromEntries(data.fields.map((f) => [f, true])) as Record<string, true>;
        setErrors(errs);
        focusFirstError(errs);
      }
      setServerError(res.status === 429 ? copy.errorRate : copy.errorGeneric);
      setStatus("error");
    } catch {
      setServerError(copy.errorGeneric);
      setStatus("error");
    }
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (variant === "full" && step < 3) {
      if (validate(stepFields[step as 1 | 2])) goTo(step + 1);
      return;
    }
    void submit();
  };

  const reset = () => {
    setState(initial);
    setErrors({});
    setStep(1);
    setStatus("idle");
    startedAt.current = Date.now();
  };

  const err = (key: string) => (errors[key] ? copy.errors[key] : undefined);
  const aria = (key: string, hint = false) => ({
    "aria-invalid": errors[key] ? true : undefined,
    "aria-describedby": errors[key] ? `${id(key)}-error` : hint ? `${id(key)}-hint` : undefined,
    "data-field": key,
  });
  const areaList = Object.values(areas);

  if (status === "success") {
    return (
      <m.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: tokens.duration.slow, ease: tokens.ease }}
        className="surface-light flex flex-col items-start gap-6 rounded-md bg-white p-8 text-earth-700 shadow-soft md:p-12"
        role="status"
      >
        <SuccessMark />
        <h3 ref={headingRef} tabIndex={-1} className="text-h3 outline-none">
          {copy.successTitle}
        </h3>
        <p className="max-w-md text-earth-600">{copy.successText}</p>
        <button type="button" onClick={reset} className={buttonClasses("secondary")}>
          {copy.successAgain}
        </button>
      </m.div>
    );
  }

  const honeypot = (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label htmlFor={id("website")}>Website</label>
      <input id={id("website")} name="website" tabIndex={-1} autoComplete="off" value={state.website} onChange={(e) => set("website", e.target.value)} />
    </div>
  );

  const consentField = (
    <div className="space-y-2">
      <div className="flex items-start gap-3">
        <input
          id={id("consent")}
          type="checkbox"
          checked={state.consent}
          onChange={(e) => set("consent", e.target.checked)}
          className="mt-1 size-5 shrink-0 accent-accent-700"
          {...aria("consent")}
        />
        <label htmlFor={id("consent")} className="text-sm leading-relaxed text-earth-600">
          {copy.consent}{" "}
          <Link href="/privacy" className="font-semibold text-accent-700 underline underline-offset-2">
            {copy.consentLink}
          </Link>
        </label>
      </div>
      <ErrorText id={`${id("consent")}-error`} text={err("consent")} />
    </div>
  );

  const submitButton = (
    <button type="submit" disabled={status === "submitting"} className={buttonClasses("primary", "disabled:opacity-70")} data-magnetic="">
      {status === "submitting" ? (
        <>
          <Loader2 aria-hidden="true" className="size-4 animate-spin" />
          {copy.sending}
        </>
      ) : (
        <>
          {copy.submit}
          <ArrowRight aria-hidden="true" className="size-4" strokeWidth={1.75} />
        </>
      )}
    </button>
  );

  const serverAlert = (
    <div aria-live="assertive">
      {serverError && <p className="rounded-sm border-l-2 border-accent-700 bg-accent-200/20 px-4 py-3 text-sm text-earth-800">{serverError}</p>}
    </div>
  );

  /* ───────────── Short variant (home) ───────────── */
  if (variant === "short") {
    return (
      <form ref={formRef} onSubmit={onSubmit} noValidate className="surface-light relative space-y-5 rounded-md bg-cream p-6 text-earth-700 shadow-lift md:p-10" aria-label={copy.shortTitle}>
        {honeypot}
        <div className="grid gap-5 md:grid-cols-2">
          <Field id={id("name")} label={copy.nameLabel} error={err("name")}>
            <input id={id("name")} autoComplete="name" value={state.name} onChange={(e) => set("name", e.target.value)} className={inputCls} {...aria("name")} />
          </Field>
          <Field id={id("email")} label={copy.emailLabel} error={err("email")}>
            <input id={id("email")} type="email" autoComplete="email" value={state.email} onChange={(e) => set("email", e.target.value)} className={inputCls} {...aria("email")} />
          </Field>
          <Field id={id("profile")} label={copy.profileLabel} error={err("profile")}>
            <select id={id("profile")} value={state.profile} onChange={(e) => set("profile", e.target.value as ProfileId)} className={inputCls} {...aria("profile")}>
              <option value="">{copy.profilePlaceholder}</option>
              {PROFILES.map((p) => (
                <option key={p} value={p}>
                  {copy.profileOptions[p].label}
                </option>
              ))}
            </select>
          </Field>
          <Field id={id("areas")} label={copy.areaLabel} error={errors.areas ? copy.errors.area : undefined}>
            <select id={id("areas")} value={state.areas[0] ?? ""} onChange={(e) => set("areas", e.target.value ? [e.target.value] : [])} className={inputCls} {...aria("areas")}>
              <option value="">{copy.areaPlaceholder}</option>
              {areaList.map((a) => (
                <option key={a.slug} value={a.slug}>
                  {a.name} — {a.subtitle}
                </option>
              ))}
              <option value="non-so">{copy.areaUnsure}</option>
            </select>
          </Field>
        </div>
        <Field id={id("message")} label={copy.messageLabel} error={err("message")}>
          <textarea id={id("message")} rows={4} placeholder={copy.messagePlaceholder} value={state.message} onChange={(e) => set("message", e.target.value)} className={inputCls} {...aria("message")} />
        </Field>
        {consentField}
        {serverAlert}
        {submitButton}
      </form>
    );
  }

  /* ───────────── Full guided variant (contact page) ───────────── */
  const stepTitles = [copy.profileQuestion, copy.areasQuestion, copy.steps.details];
  const stepLabels = [copy.steps.profile, copy.steps.need, copy.steps.details];

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="surface-light relative rounded-md bg-white p-6 text-earth-700 shadow-soft md:p-10">
      {honeypot}
      {/* Progress */}
      <ol className="mb-10 grid grid-cols-3 gap-3" aria-label={`${copy.steps.profile} · ${copy.steps.need} · ${copy.steps.details}`}>
        {stepLabels.map((label, i) => {
          const n = i + 1;
          const state = n < step ? "done" : n === step ? "current" : "todo";
          return (
            <li key={label} aria-current={state === "current" ? "step" : undefined}>
              <span className="block h-1 overflow-hidden rounded-full bg-sand-200">
                <m.span
                  className="block h-full origin-left bg-accent-700"
                  initial={false}
                  animate={{ scaleX: n <= step ? 1 : 0 }}
                  transition={{ duration: tokens.duration.slow, ease: tokens.ease }}
                />
              </span>
              <span className={`mt-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] ${state === "todo" ? "text-earth-500" : "text-earth-700"}`}>
                {state === "done" ? <Check aria-hidden="true" className="size-3.5 text-accent-700" /> : <span aria-hidden="true">{n}</span>}
                {label}
              </span>
            </li>
          );
        })}
      </ol>

      <AnimatePresence mode="wait" custom={dir} initial={false}>
        <m.fieldset
          key={step}
          custom={dir}
          initial={{ opacity: 0, x: dir * 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: dir * -24 }}
          transition={{ duration: tokens.duration.base, ease: tokens.ease }}
          className="min-w-0 space-y-6"
        >
          <legend className="contents">
            <h3 ref={headingRef} tabIndex={-1} className="text-h3 mb-2 outline-none">
              <span className="sr-only">
                {`${stepLabels[step - 1]} (${step}/3) — `}
              </span>
              {stepTitles[step - 1]}
            </h3>
          </legend>

          {step === 1 && (
            <div className="space-y-3">
              <div role="radiogroup" aria-labelledby={`${id("profile")}-label`} aria-describedby={errors.profile ? `${id("profile")}-error` : undefined} className="grid gap-3 md:grid-cols-3">
                <span id={`${id("profile")}-label`} className="sr-only">
                  {copy.profileQuestion}
                </span>
                {PROFILES.map((p, i) => {
                  const checked = state.profile === p;
                  return (
                    <label
                      key={p}
                      className={`relative flex cursor-pointer flex-col gap-2 rounded-sm border p-5 transition-[border-color,background-color,box-shadow] duration-300 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent-700 ${
                        checked ? "border-accent-700 bg-cream shadow-soft" : "border-earth-700/20 hover:border-earth-700/50"
                      }`}
                    >
                      <input
                        type="radio"
                        name="profile"
                        value={p}
                        checked={checked}
                        onChange={() => set("profile", p)}
                        className="sr-only"
                        data-field={i === 0 ? "profile" : undefined}
                      />
                      <span className="flex items-center justify-between">
                        <span className="font-display text-lg font-medium">{copy.profileOptions[p].label}</span>
                        <span aria-hidden="true" className={`flex size-5 items-center justify-center rounded-full border transition-colors ${checked ? "border-accent-700 bg-accent-700 text-white" : "border-earth-700/30"}`}>
                          {checked && <Check className="size-3" strokeWidth={3} />}
                        </span>
                      </span>
                      <span className="text-sm text-earth-500">{copy.profileOptions[p].hint}</span>
                    </label>
                  );
                })}
              </div>
              <ErrorText id={`${id("profile")}-error`} text={err("profile")} />
            </div>
          )}

          {step === 2 && (
            <>
              <div className="space-y-3">
                <p id={`${id("areas")}-label`} className="text-sm font-semibold">
                  {copy.areaLabel} <span className="font-normal text-earth-500">· {copy.areasHint}</span>
                </p>
                <div role="group" aria-labelledby={`${id("areas")}-label`} aria-describedby={errors.areas ? `${id("areas")}-error` : undefined} className="flex flex-wrap gap-2">
                  {[...areaList.map((a) => ({ value: a.slug as string, label: a.name })), { value: "non-so", label: copy.areaUnsure }].map((opt, i) => {
                    const checked = state.areas.includes(opt.value);
                    return (
                      <label
                        key={opt.value}
                        className={`flex min-h-11 cursor-pointer items-center gap-2 rounded-full border px-5 text-sm font-semibold transition-colors duration-300 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent-700 ${
                          checked ? "border-earth-700 bg-earth-700 text-cream" : "border-earth-700/25 hover:border-earth-700/60"
                        }`}
                      >
                        <input
                          type="checkbox"
                          className="sr-only"
                          checked={checked}
                          data-field={i === 0 ? "areas" : undefined}
                          onChange={() => {
                            const next =
                              opt.value === "non-so"
                                ? checked ? [] : ["non-so"]
                                : checked
                                  ? state.areas.filter((v) => v !== opt.value)
                                  : [...state.areas.filter((v) => v !== "non-so"), opt.value];
                            set("areas", next);
                          }}
                        />
                        {checked && <Check aria-hidden="true" className="size-3.5" strokeWidth={2.5} />}
                        {opt.label}
                      </label>
                    );
                  })}
                </div>
                <ErrorText id={`${id("areas")}-error`} text={err("areas")} />
              </div>
              <div className="grid gap-5 md:grid-cols-2">
                <Field id={id("city")} label={copy.cityLabel} optional={copy.optional}>
                  <select id={id("city")} value={state.city} onChange={(e) => set("city", e.target.value)} className={inputCls} data-field="city">
                    <option value="">—</option>
                    {CITY_VALUES.map((c) => (
                      <option key={c} value={c}>
                        {c === "altra" ? copy.cityOther : cities[c]}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field id={id("timing")} label={copy.timingLabel} optional={copy.optional}>
                  <select id={id("timing")} value={state.timing} onChange={(e) => set("timing", e.target.value)} className={inputCls} data-field="timing">
                    <option value="">—</option>
                    {copy.timingOptions.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>
              <Field id={id("message")} label={copy.messageLabel} error={err("message")}>
                <textarea id={id("message")} rows={5} placeholder={copy.messagePlaceholder} value={state.message} onChange={(e) => set("message", e.target.value)} className={inputCls} {...aria("message")} />
              </Field>
            </>
          )}

          {step === 3 && (
            <>
              <div className="grid gap-5 md:grid-cols-2">
                <Field id={id("name")} label={copy.nameLabel} error={err("name")}>
                  <input id={id("name")} autoComplete="name" value={state.name} onChange={(e) => set("name", e.target.value)} className={inputCls} {...aria("name")} />
                </Field>
                <Field id={id("email")} label={copy.emailLabel} error={err("email")}>
                  <input id={id("email")} type="email" autoComplete="email" value={state.email} onChange={(e) => set("email", e.target.value)} className={inputCls} {...aria("email")} />
                </Field>
                <Field id={id("phone")} label={copy.phoneLabel} optional={copy.optional} error={err("phone")}>
                  <input id={id("phone")} type="tel" autoComplete="tel" value={state.phone} onChange={(e) => set("phone", e.target.value)} className={inputCls} {...aria("phone")} />
                </Field>
                <Field id={id("organization")} label={copy.organizationLabel} optional={copy.optional}>
                  <input id={id("organization")} autoComplete="organization" value={state.organization} onChange={(e) => set("organization", e.target.value)} className={inputCls} data-field="organization" />
                </Field>
              </div>
              {consentField}
            </>
          )}
        </m.fieldset>
      </AnimatePresence>

      <div className="mt-8 space-y-4">
        {serverAlert}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-earth-700/10 pt-6">
          {step > 1 ? (
            <button type="button" onClick={() => goTo(step - 1)} className={buttonClasses("ghost")}>
              <ArrowLeft aria-hidden="true" className="size-4" strokeWidth={1.75} />
              {copy.back}
            </button>
          ) : (
            <span />
          )}
          {step < 3 ? (
            <button type="submit" className={buttonClasses("primary")}>
              {copy.next}
              <ArrowRight aria-hidden="true" className="size-4" strokeWidth={1.75} />
            </button>
          ) : (
            submitButton
          )}
        </div>
      </div>
    </form>
  );
}
