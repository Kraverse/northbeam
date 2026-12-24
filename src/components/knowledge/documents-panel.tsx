"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { EmptyState } from "@/components/ui/empty-state";
import { documents, type KnowledgeDocument } from "@/lib/mock-data";
import { timeAgo } from "@/lib/utils";
import { BookOpen, CircleAlert, Search } from "lucide-react";

function statusBadge(s: KnowledgeDocument["status"]) {
  if (s === "processed") return <Badge variant="success" dot>Available to assistant</Badge>;
  if (s === "processing") return <Badge variant="info" dot>Preparing</Badge>;
  return <Badge variant="critical" dot>Not available</Badge>;
}

/**
 * Read-only view of seeded knowledge records (synthetic demo data).
 * Upload, re-index and delete are deferred post-MVP (see docs/PRODUCT_SPEC.md).
 */
export function KnowledgeRecordsList() {
  const [query, setQuery] = useState("");
  const visible = documents.filter((d) => d.title.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-2xl text-[13px] text-muted-foreground">
          Seeded demo records. The assistant cites these when answering employees. Records are added by the
          developer seed process, not uploaded here.
        </p>
        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search records…" className="pl-8" value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
      </div>

      <Card>
        <CardContent className="p-2 sm:p-3">
          {visible.length === 0 ? (
            <EmptyState
              icon={BookOpen}
              title={query ? "No records match" : "No records seeded"}
              description={query ? "Try a different search." : "The demo workspace has no seeded knowledge records."}
            />
          ) : (
            visible.map((d) => (
              <div key={d.id} className="-mx-1 flex items-center gap-4 rounded-md border-b border-border px-5 py-3.5 last:border-0">
                <div className="flex size-9 shrink-0 items-center justify-center rounded-md bg-muted text-[10px] font-semibold uppercase text-ink-500">
                  {d.type}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13.5px] font-medium">{d.title}</p>
                  <p className="mt-0.5 text-[12px] text-muted-foreground">
                    {d.category} · seeded for demo · updated {timeAgo(d.updatedAt)}
                    {d.status === "processed" && ` · ${d.chunkCount} sections`}
                  </p>
                  {d.status === "failed" && (
                    <p className="mt-1 flex items-center gap-1 text-[12px] text-status-critical">
                      <CircleAlert className="size-3.5" /> Could not be prepared for the assistant. Fix the source record in the seed data.
                    </p>
                  )}
                </div>
                <div className="hidden sm:block">{statusBadge(d.status)}</div>
              </div>
            ))
          )}
        </CardContent>
      </Card>
    </div>
  );
}
