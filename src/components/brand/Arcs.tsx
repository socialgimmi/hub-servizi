import { colors } from "@/design/tokens";

export type Corner = "br" | "bl" | "tr" | "tl";

/** Cover palette, inner → outer (darkest inside, as in the company profile). */
export const ARC_TONES = [colors.sand[400], colors.sand[300], colors.sand[200], colors.sand[100]];
export const ARC_TONES_DARK = ["#6B604E", "#5E5444", "#564C3D", "#51473A"];

const flip: Record<Corner, string> = {
  br: "",
  bl: "translate(100 0) scale(-1 1)",
  tr: "translate(0 100) scale(1 -1)",
  tl: "translate(100 100) scale(-1 -1)",
};

/** Quarter-circle path centred on the bottom-right corner of a 100×100 box. */
export const quarterArc = (r: number, cx = 100, cy = 100) => `M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx} ${cy - r}`;

/**
 * The signature motif: concentric quarter arcs, as on the cover of the company profile.
 * Purely decorative (aria-hidden). Scales to its container.
 */
export function Arcs({
  corner = "br",
  tones = ARC_TONES,
  inner = 34,
  band = 11,
  gap = 5,
  className,
  preserve = "xMaxYMax meet",
}: {
  corner?: Corner;
  tones?: readonly string[];
  inner?: number;
  band?: number;
  gap?: number;
  className?: string;
  preserve?: string;
}) {
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio={preserve} aria-hidden="true" focusable="false" className={className}>
      <g transform={flip[corner]}>
        {tones.map((tone, i) => (
          <path
            key={i}
            d={quarterArc(inner + band / 2 + i * (band + gap))}
            fill="none"
            stroke={tone}
            strokeWidth={band}
          />
        ))}
      </g>
    </svg>
  );
}

/** Thin section divider: a row of small arcs drawn as a line. */
export function ArcDivider({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 24" aria-hidden="true" focusable="false" className={className} fill="none">
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M ${i * 8} 24 A ${24 - i * 8} ${24 - i * 8} 0 0 1 24 ${i * 8}`} stroke={ARC_TONES[i]} strokeWidth="3" />
      ))}
      <path d="M 36 22 H 240" stroke={colors.sand[300]} strokeWidth="1" />
    </svg>
  );
}
