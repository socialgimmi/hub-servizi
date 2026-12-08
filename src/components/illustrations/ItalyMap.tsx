import { colors } from "@/design/tokens";

/**
 * Stylised dot-matrix map of Italy (illustrative, not cartographic).
 * The dots are computed at build time from a simplified outline (lon, lat).
 */
const MAINLAND: [number, number][] = [
  [6.8, 45.8], [7.2, 45.95], [7.9, 45.95], [8.4, 46.3], [8.9, 46.1], [9.3, 46.5], [10.1, 46.6], [10.5, 46.9],
  [11.0, 46.8], [12.2, 47.1], [12.7, 46.7], [13.7, 46.5], [13.6, 45.8], [13.1, 45.7], [12.4, 45.4], [12.3, 44.9],
  [12.3, 44.4], [12.6, 44.0], [13.6, 43.5], [14.2, 42.6], [15.0, 42.1], [15.9, 41.95], [16.2, 41.6], [16.9, 41.15],
  [18.0, 40.65], [18.5, 40.1], [18.35, 39.8], [18.0, 40.05], [17.2, 40.45], [16.6, 40.1], [16.55, 39.6], [17.15, 39.4],
  [16.5, 38.7], [16.05, 37.95], [15.65, 38.0], [15.7, 38.3], [16.0, 38.7], [15.8, 39.1], [15.7, 39.8], [15.6, 40.05],
  [15.0, 40.2], [14.9, 40.6], [14.3, 40.6], [14.1, 40.8], [13.8, 41.2], [13.0, 41.25], [12.4, 41.7], [11.8, 42.1],
  [11.1, 42.4], [10.5, 42.95], [10.3, 43.5], [10.2, 43.9], [9.8, 44.1], [8.9, 44.4], [8.2, 43.9], [7.5, 43.8],
  [7.0, 44.1], [6.9, 44.6], [7.0, 45.2],
];
const SICILY: [number, number][] = [
  [12.4, 37.8], [12.5, 38.05], [13.3, 38.2], [14.3, 38.05], [15.6, 38.3], [15.2, 37.5], [15.3, 37.0], [15.1, 36.65],
  [14.3, 37.0], [13.6, 37.25], [12.6, 37.6],
];
const SARDINIA: [number, number][] = [
  [8.2, 41.0], [9.2, 41.25], [9.7, 40.9], [9.8, 40.0], [9.6, 39.2], [9.1, 39.15], [8.4, 38.9], [8.4, 39.6],
  [8.5, 40.3], [8.3, 40.6],
];

const K = 40;
const COS = Math.cos((42 * Math.PI) / 180);
const project = (lon: number, lat: number) => [(lon - 6.2) * COS * K, (47.4 - lat) * K] as const;

function inside(lon: number, lat: number, poly: [number, number][]) {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i];
    const [xj, yj] = poly[j];
    if (yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
}

const STEP = 6.4;
const dots: [number, number][] = [];
for (let y = 0; y <= 440; y += STEP) {
  for (let x = 0; x <= 380; x += STEP) {
    const lon = x / (COS * K) + 6.2;
    const lat = 47.4 - y / K;
    if ([MAINLAND, SICILY, SARDINIA].some((p) => inside(lon, lat, p))) dots.push([x, y]);
  }
}

const DOTS_PATH = dots.map(([x, y]) => `M${x.toFixed(1)} ${y.toFixed(1)}h0`).join("");

export interface MapCity {
  name: string;
  lon: number;
  lat: number;
  hq?: boolean;
  labelSide?: "left" | "right" | "top" | "bottom";
}

export function ItalyMap({ cities, label, className = "" }: { cities: MapCity[]; label: string; className?: string }) {
  return (
    <svg viewBox="0 0 380 440" role="img" aria-label={label} className={className}>
      {/* All dots in one path: round caps on zero-length segments (one DOM node instead of ~1,000). */}
      <path d={DOTS_PATH} stroke={colors.sand[400]} strokeWidth="3.2" strokeLinecap="round" fill="none" />
      {cities.map((c) => {
        const [x, y] = project(c.lon, c.lat);
        const side = c.labelSide ?? "right";
        const tx = side === "left" ? x - 12 : side === "right" ? x + 12 : x;
        const ty = side === "top" ? y - 13 : side === "bottom" ? y + 20 : y + 4;
        const anchor = side === "left" ? "end" : side === "right" ? "start" : "middle";
        return (
          <g key={c.name}>
            {c.hq && <circle cx={x} cy={y} r="7" fill="none" stroke={colors.accent[700]} strokeWidth="1.5" className="pulse-ring" />}
            <circle cx={x} cy={y} r={c.hq ? 6 : 4.5} fill={c.hq ? colors.accent[700] : colors.earth[700]} stroke={colors.white} strokeWidth="1.5" />
            <text x={tx} y={ty} textAnchor={anchor} fontSize="12.5" fontWeight={c.hq ? 700 : 600} fill={colors.earth[800]} className="font-sans">
              {c.name}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
