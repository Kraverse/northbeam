import { PageHeader } from "@/components/shell/app-shell";
import { KnowledgeRecordsList } from "@/components/knowledge/documents-panel";

export default function StaffKnowledgeBase() {
  return (
    <div>
      <PageHeader
        title="Knowledge base"
        description="Seeded runbooks and policies the assistant can cite. Read-only in this demo."
      />
      <KnowledgeRecordsList />
    </div>
  );
}
