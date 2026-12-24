"use client";

import { Suspense } from "react";

import { useParams, useRouter } from "next/navigation";
import { PageHeader } from "@/components/shell/app-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { RequestTimeline } from "@/components/requests/request-timeline";
import {
  accessRequests,
  requestStatusLabel,
  requestStatusVariant,
} from "@/lib/mock-data";
import { timeAgo } from "@/lib/utils";
import { ArrowLeft, Sparkles } from "lucide-react";

function EmployeeRequestDetailContent() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const request = accessRequests.find((r) => r.id === params.id) ?? accessRequests[0];

  return (
    <div className="mx-auto max-w-3xl">
      <button
        onClick={() => router.push("/employee/requests")}
        className="mb-4 inline-flex items-center gap-1.5 text-[13px] font-medium text-muted-foreground hover:text-foreground cursor-pointer"
      >
        <ArrowLeft className="size-3.5" /> All requests
      </button>

      <div className="mb-1 flex items-center gap-2">
        <span className="font-mono text-[12.5px] text-muted-foreground">{request.id}</span>
        <Badge variant={requestStatusVariant(request.status)} dot>
          {requestStatusLabel(request.status)}
        </Badge>
      </div>
      <h1 className="mb-6 text-[21px] font-semibold tracking-[-0.02em] text-foreground">
        {request.item}
      </h1>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-[14px]">Your justification</CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <p className="text-[13.5px] leading-relaxed text-foreground">{request.justification}</p>
            </CardContent>
          </Card>

          {request.aiPrepared && (
            <Card className="border-brand-200 bg-brand-50/30">
              <CardContent className="flex gap-3 p-5">
                <Sparkles className="mt-0.5 size-4 shrink-0 text-brand-600" />
                <div>
                  <div className="flex items-center gap-2">
                    <p className="text-[13px] font-medium text-foreground">AI pre-check</p>
                    <Badge
                      variant={
                        request.aiPrepared.risk === "low"
                          ? "success"
                          : request.aiPrepared.risk === "medium"
                          ? "warning"
                          : "critical"
                      }
                    >
                      {request.aiPrepared.risk} risk
                    </Badge>
                  </div>
                  <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">
                    {request.aiPrepared.note}
                  </p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-[13px] text-muted-foreground">Approval progress</CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <RequestTimeline steps={request.steps} />
            </CardContent>
          </Card>

          <Card>
            <CardContent className="space-y-3 p-4 text-[13px]">
              <DetailRow label="Approver" value={request.approver ?? "—"} />
              <DetailRow label="Submitted" value={timeAgo(request.createdAt)} />
              <DetailRow label="Last updated" value={timeAgo(request.updatedAt)} />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium text-foreground">{value}</span>
    </div>
  );
}

export default function EmployeeRequestDetail() {
  return (
    <Suspense fallback={null}>
      <EmployeeRequestDetailContent />
    </Suspense>
  );
}
