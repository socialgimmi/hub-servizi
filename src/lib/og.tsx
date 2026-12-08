import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { HUB_PATH, SERVIZI_PATH } from "@/components/brand/logo-paths";
import { colors } from "@/design/tokens";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

const font = (file: string) => readFile(join(process.cwd(), "src/fonts/og", file));

/** Branded Open Graph card: cream background, cover arcs, logo, eyebrow and title. */
export async function ogImage({ title, eyebrow }: { title: string; eyebrow: string }) {
  const [light, medium, label] = await Promise.all([
    font("outfit-latin-300-normal.woff"),
    font("outfit-latin-600-normal.woff"),
    font("manrope-latin-600-normal.woff"),
  ]);
  const bands = [300, 450, 600, 750];
  const tones = [colors.sand[400], colors.sand[300], colors.sand[200], colors.sand[100]];

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: colors.sand[50], position: "relative", padding: 72 }}>
        <svg width="760" height="630" viewBox="240 370 760 630" style={{ position: "absolute", right: 0, bottom: 0 }}>
          {bands.map((r, i) => (
            <path key={r} d={`M ${1000 - r} 1000 A ${r} ${r} 0 0 1 1000 ${1000 - r}`} fill="none" stroke={tones[i]} strokeWidth="104" />
          ))}
        </svg>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%" }}>
          <svg width="170" height="108" viewBox="0 0 1125 712">
            <path d={HUB_PATH} fill={colors.sand[500]} fillRule="evenodd" />
            <path d={SERVIZI_PATH} fill={colors.sand[500]} fillRule="evenodd" />
          </svg>
          <div style={{ display: "flex", flexDirection: "column", maxWidth: 820 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 18, fontFamily: "Manrope", fontSize: 20, letterSpacing: 6, color: colors.sand[700], textTransform: "uppercase" }}>
              <div style={{ width: 48, height: 2, background: colors.sand[500] }} />
              {eyebrow}
            </div>
            <div style={{ marginTop: 24, fontFamily: "Outfit", fontWeight: 300, fontSize: 66, lineHeight: 1.05, letterSpacing: -2, color: colors.earth[800] }}>
              {title}
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Outfit", data: light, weight: 300, style: "normal" },
        { name: "Outfit", data: medium, weight: 600, style: "normal" },
        { name: "Manrope", data: label, weight: 600, style: "normal" },
      ],
    },
  );
}
