import Image from "next/image";

type Tone = "sand" | "cream" | "earth";
const files: Record<Tone, string> = {
  sand: "/brand/hub-servizi-logo.svg",
  cream: "/brand/hub-servizi-logo-light.svg",
  earth: "/brand/hub-servizi-logo-dark.svg",
};

/** Full wordmark ("hub" + "s e r v i z i"), served as a cached static SVG. */
export function Logo({
  tone = "sand",
  className,
  width = 112,
  priority,
  alt = "Hub Servizi",
}: {
  tone?: Tone;
  className?: string;
  width?: number;
  priority?: boolean;
  alt?: string;
}) {
  return (
    <Image
      src={files[tone]}
      alt={alt}
      width={width}
      height={Math.round((width * 712) / 1125)}
      className={className}
      priority={priority}
      unoptimized
    />
  );
}
