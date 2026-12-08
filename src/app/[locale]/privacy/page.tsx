import { privacyDoc as doc } from "@/content/it/legal";
import { metadataFor, resolvePage, type PageProps } from "@/lib/page";
import { LegalPage } from "@/components/sections/pages/LegalPage";

export const generateMetadata = metadataFor("/privacy", () => ({ title: doc.metaTitle, description: doc.metaDescription }));

export default async function Page(props: PageProps) {
  const { content, notice } = await resolvePage(props, "/privacy");
  return <LegalPage doc={doc} draftNotice={content.ui.common.draftLegal} notice={notice} />;
}
