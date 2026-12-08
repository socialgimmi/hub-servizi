import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/Button";
import { HeroArcs } from "@/components/sections/home/HeroArcs";
import { Eyebrow } from "@/components/ui/Section";
import type { Content } from "@/content/types";

export function NotFoundView({ content }: { content: Content }) {
  const t = content.ui.notFound;
  return (
    <section aria-labelledby="nf-title" className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-sand-50 pb-20 pt-32">
      <HeroArcs className="pointer-events-none absolute bottom-0 right-0 -z-10 h-[70svh] w-auto opacity-90 md:h-[90svh]" />
      <div className="container-hub">
        <Eyebrow className="mb-8">{t.label}</Eyebrow>
        <p aria-hidden="true" className="font-display text-[clamp(6rem,4rem+12vw,14rem)] font-extralight leading-none text-sand-400">
          404
        </p>
        <h1 id="nf-title" className="text-h2 mt-4 max-w-2xl text-earth-800">
          {t.title}
        </h1>
        <p className="text-lead mt-6 max-w-xl text-earth-600">{t.text}</p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Button href="/">{t.home}</Button>
          <Button href="/#aree" variant="secondary">
            {t.areas}
          </Button>
        </div>
        <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-3">
          {Object.values(content.areas).map((a) => (
            <li key={a.slug}>
              <Link href={`/${a.slug}`} className="link-underline font-semibold text-earth-700">
                {a.number} {a.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
