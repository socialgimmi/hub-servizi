import type { ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { ArrowRight } from "lucide-react";

type Variant = "primary" | "secondary" | "ghost";

const base =
  "group relative inline-flex items-center justify-center gap-3 rounded-sm text-[0.95rem] font-semibold tracking-[0.01em] transition-[background-color,color,border-color,box-shadow,transform] duration-300 ease-hub focus-visible:outline-offset-4";

const variants: Record<Variant, string> = {
  primary:
    "min-h-12 px-6 py-3 bg-accent-700 text-white hover:bg-accent-800 shadow-soft dark-surface:bg-accent-200 dark-surface:text-earth-900 dark-surface:hover:bg-cream",
  secondary:
    "min-h-12 px-6 py-3 border border-earth-700/30 text-earth-700 hover:border-earth-700 hover:bg-earth-700 hover:text-cream dark-surface:border-cream/40 dark-surface:text-cream dark-surface:hover:bg-cream dark-surface:hover:text-earth-800",
  ghost:
    "min-h-11 py-2 text-earth-700 hover:text-accent-700 dark-surface:text-cream dark-surface:hover:text-accent-200",
};

export function buttonClasses(variant: Variant = "primary", className = "") {
  return `${base} ${variants[variant]} ${className}`;
}

function Inner({ children, arrow }: { children: ReactNode; arrow: boolean }) {
  return (
    <>
      <span>{children}</span>
      {arrow && (
        <ArrowRight
          aria-hidden="true"
          className="size-4 shrink-0 transition-transform duration-300 ease-hub group-hover:translate-x-1"
          strokeWidth={1.75}
        />
      )}
    </>
  );
}

/** Link styled as a button. Internal hrefs are locale-aware; "#…" anchors stay plain. */
export function Button({
  href,
  children,
  variant = "primary",
  arrow = true,
  className = "",
  cursorLabel,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  arrow?: boolean;
  className?: string;
  cursorLabel?: string;
}) {
  const cls = buttonClasses(variant, className);
  const fx = variant === "primary" ? { "data-magnetic": "" } : {};
  const cursor = cursorLabel ? { "data-cursor": cursorLabel } : {};
  if (href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) {
    return (
      <a href={href} className={cls} {...fx} {...cursor}>
        <Inner arrow={arrow}>{children}</Inner>
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...fx} {...cursor}>
      <Inner arrow={arrow}>{children}</Inner>
    </Link>
  );
}
