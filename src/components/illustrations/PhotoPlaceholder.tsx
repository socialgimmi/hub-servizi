import { Arcs, type Corner } from "@/components/brand/Arcs";
import { AreaIcon } from "./AreaIcon";
import type { AreaSlug } from "@/content/types";

/**
 * Elegant stand-in for a photograph: sand gradient, the arc motif and the area's line-art icon.
 * Each slot is listed in IMAGES_TODO.md (format, ratio, suggested subject) for replacement.
 */
export function PhotoPlaceholder({
  slot,
  area,
  corner = "br",
  className = "",
  dark = false,
}: {
  slot: string;
  area?: AreaSlug;
  corner?: Corner;
  className?: string;
  dark?: boolean;
}) {
  return (
    <div
      data-image-slot={slot}
      aria-hidden="true"
      className={`relative overflow-hidden rounded-md ${
        dark ? "bg-gradient-to-br from-earth-600 to-earth-800 text-sand-300" : "bg-gradient-to-br from-sand-100 via-sand-200 to-sand-300 text-earth-600"
      } ${className}`}
    >
      <Arcs
        corner={corner}
        tones={dark ? ["#7A6E5B", "#6E6351", "#635947", "#5A503F"] : ["#C9B89D", "#D8CCB7", "#E5DCCD", "#EFE9DF"]}
        className="absolute inset-0 h-full w-full"
        preserve={corner === "br" ? "xMaxYMax slice" : corner === "bl" ? "xMinYMax slice" : corner === "tr" ? "xMaxYMin slice" : "xMinYMin slice"}
      />
      {area && (
        <div className="absolute left-6 top-6 md:left-8 md:top-8">
          <AreaIcon slug={area} className="size-16 opacity-80 md:size-20" />
        </div>
      )}
    </div>
  );
}
