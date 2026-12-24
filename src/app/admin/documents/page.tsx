import { PageHeader } from "@/components/shell/app-shell";
import { KnowledgeRecordsList } from "@/components/knowledge/documents-panel";

export default function AdminDocuments() {
  return (
    <div>
      <PageHeader
        title="Documents"
        description="Seeded company IT documents the assistant can cite. Read-only in this demo; uploads are not part of the MVP."
      />
      <KnowledgeRecordsList />
    </div>
  );
}
