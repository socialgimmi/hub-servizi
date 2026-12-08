import { Section, SectionHeader } from "@/components/ui/Section";
import { AreaCard } from "./AreaCard";
import type { Content } from "@/content/types";

export function AreasGrid({ content, id = "aree" }: { content: Content; id?: string }) {
  const h = content.home.areas;
  return (
    <Section id={id} tone="cream" labelledBy={`${id}-title`}>
      <div className="container-hub">
        <SectionHeader id={`${id}-title`} eyebrow={h.eyebrow} title={h.title} lead={h.lead} align="split" />
        <p className="mt-10 text-sm text-earth-500 lg:hidden">{h.tapHint}</p>
        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:mt-16 lg:gap-6">
          {Object.values(content.areas).map((a, i) => (
            <AreaCard key={a.slug} area={a} index={i} discover={content.ui.common.discover} toggleLabel={h.tapHint} />
          ))}
        </div>
      </div>
    </Section>
  );
}
