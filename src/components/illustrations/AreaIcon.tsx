import type { AreaSlug } from "@/content/types";

/** Custom line-art icons, one per area (48×48, stroke = currentColor). */
const paths: Record<AreaSlug, React.ReactNode> = {
  mobility: (
    <>
      <path d="M5 32v-4.5a2 2 0 0 1 2-2h3.5l5.5-6.5h14l6.5 6.5H41a2 2 0 0 1 2 2V32" />
      <path d="M10 32H5M38 32h5M19 32h10M17 25.5h20" />
      <circle cx="14.5" cy="32" r="4" />
      <circle cx="33.5" cy="32" r="4" />
      <path d="M6 41c3-2 5-2 8 0s5 2 8 0 5-2 8 0 5 2 8 0 3-2 4-1" opacity=".55" />
    </>
  ),
  "real-estate": (
    <>
      <path d="M7 22 24 8l17 14" />
      <path d="M11 19v21h26V19" />
      <path d="M20.5 40v-9h7v9" />
      <path d="M31 10.5v-3h4v6.5" />
      <path d="M16 25h4M28 25h4" opacity=".55" />
    </>
  ),
  logistic: (
    <>
      <path d="M5 13h29a7 7 0 0 1 7 7v12H5z" />
      <path d="M5 21h36M14 13v8M24 13v8M33 13.5V21" />
      <circle cx="12.5" cy="33" r="3.5" fill="currentColor" stroke="none" opacity=".18" />
      <circle cx="12.5" cy="33" r="3.5" />
      <circle cx="33.5" cy="33" r="3.5" />
      <path d="M4 42h40" strokeDasharray="2 4" opacity=".55" />
    </>
  ),
  experience: (
    <>
      <ellipse cx="24" cy="22" rx="18" ry="7" />
      <path d="M6 22v7c0 4 8 7.5 18 7.5S42 33 42 29v-7" />
      <ellipse cx="24" cy="22" rx="9" ry="3" opacity=".55" />
      <path d="M24 15V5l6 2.2-6 2.3" />
      <path d="M12 33.5v5M36 33.5v5M24 36.5v5" opacity=".55" />
    </>
  ),
};

export function AreaIcon({ slug, className = "size-10" }: { slug: AreaSlug; className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" className={className}>
      {paths[slug]}
    </svg>
  );
}
