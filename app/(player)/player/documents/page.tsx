import { DocumentsScreen } from "@/components/player/documents-screen";
import { getDocuments } from "@/lib/account/api";
import { requirePortal } from "@/lib/auth/dal";

export default async function PlayerDocumentsPage() {
  await requirePortal("player");

  return <DocumentsScreen documents={await getDocuments()} />;
}
