import { legalNotesDoc as doc } from "@/content/it/legal";
import { metadataFor, resolvePage, type PageProps } from "@/lib/page";
import { LegalPage } from "@/components/sections/pages/LegalPage";

export const generateMetadata = metadataFor("/note-legali", () => ({ title: doc.metaTitle, description: doc.metaDescription }));

export default async function Page(props: PageProps) {
  const { content, notice } = await resolvePage(props, "/note-legali");
  return <LegalPage doc={doc} draftNotice={content.ui.common.draftLegal} notice={notice} />;
}
