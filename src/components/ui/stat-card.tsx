import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

export function StatCard({
  label,
  value,
  hint,
  icon: Icon,
  tone = "default",
}: {
  label: string;
  value: string | number;
  hint?: string;
  icon: LucideIcon;
  tone?: "default" | "brand" | "warning" | "critical";
}) {
  return (
    <Card className={cn(tone === "brand" && "border-brand-200 bg-brand-50/40")}>
      <CardContent className="flex items-start justify-between gap-4 p-5">
        <div className="min-w-0">
          <p className="text-[13px] text-muted-foreground">{label}</p>
          <p
            className={cn(
              "mt-1 text-2xl font-semibold tracking-[-0.02em]",
              tone === "brand" ? "text-brand-900" : "text-foreground",
              tone === "critical" && "text-status-critical",
              tone === "warning" && "text-status-open"
            )}
          >
            {value}
          </p>
          {hint && <p className="mt-1 text-[12px] text-muted-foreground">{hint}</p>}
        </div>
        <div
          className={cn(
            "flex size-10 shrink-0 items-center justify-center rounded-full",
            tone === "brand" ? "bg-white" : "bg-muted"
          )}
        >
          <Icon className={cn("size-[18px]", tone === "brand" ? "text-brand-600" : "text-ink-500")} />
        </div>
      </CardContent>
    </Card>
  );
}
