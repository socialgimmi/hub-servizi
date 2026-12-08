import type { ReactNode } from "react";

export type Tone = "cream" | "white" | "sand" | "dark" | "darker";

const tones: Record<Tone, string> = {
  cream: "bg-cream text-earth-700",
  white: "bg-white text-earth-700",
  sand: "bg-sand-50 text-earth-700",
  dark: "surface-dark bg-earth-700 text-cream",
  darker: "surface-dark bg-earth-800 text-cream",
};

export function Section({
  children,
  tone = "cream",
  id,
  className = "",
  labelledBy,
}: {
  children: ReactNode;
  tone?: Tone;
  id?: string;
  className?: string;
  labelledBy?: string;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`relative py-20 md:py-28 lg:py-36 ${tones[tone]} ${className}`}>
      {children}
    </section>
  );
}

/** Spaced small-caps label preceded by a short rule, as on the profile cover. */
export function Eyebrow({ children, className = "", as: Tag = "p" }: { children: ReactNode; className?: string; as?: "p" | "span" | "h2" }) {
  return (
    <Tag className={`eyebrow flex items-center gap-4 text-sand-700 dark-surface:text-sand-300 ${className}`}>
      <span aria-hidden="true" className="h-px w-10 bg-current opacity-70" />
      {children}
    </Tag>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  lead,
  id,
  className = "",
  align = "left",
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  id?: string;
  className?: string;
  align?: "left" | "split";
}) {
  if (align === "split") {
    return (
      <div className={`grid gap-8 lg:grid-cols-12 lg:items-end ${className}`}>
        <div className="lg:col-span-7">
          <Eyebrow className="mb-6">{eyebrow}</Eyebrow>
          <h2 id={id} data-reveal className="text-h2">
            {title}
          </h2>
        </div>
        {lead && (
          <p data-reveal style={{ ["--reveal-i" as string]: 1 }} className="text-lead text-earth-500 dark-surface:text-sand-300 lg:col-span-5 lg:pb-2">
            {lead}
          </p>
        )}
      </div>
    );
  }
  return (
    <div className={`max-w-3xl ${className}`}>
      <Eyebrow className="mb-6">{eyebrow}</Eyebrow>
      <h2 id={id} data-reveal className="text-h2">
        {title}
      </h2>
      {lead && (
        <p data-reveal style={{ ["--reveal-i" as string]: 1 }} className="text-lead mt-6 text-earth-500 dark-surface:text-sand-300">
          {lead}
        </p>
      )}
    </div>
  );
}
