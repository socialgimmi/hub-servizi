import { getContent } from "@/content";
import { metadataFor, resolvePage, type PageProps } from "@/lib/page";
import { AreaPage } from "@/components/sections/pages/AreaPage";

const SLUG = "real-estate" as const;

export const generateMetadata = metadataFor(`/${SLUG}`, (locale) => {
  const { page } = getContent(locale).areas[SLUG];
  return { title: page.metaTitle, description: page.metaDescription };
});

export default async function Page(props: PageProps) {
  const { content, notice } = await resolvePage(props, `/${SLUG}`);
  return <AreaPage content={content} slug={SLUG} notice={notice} />;
}
