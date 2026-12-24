import { Check, Loader2, Circle } from "lucide-react";
import { cn } from "@/lib/utils";

export function RequestTimeline({
  steps,
}: {
  steps: { label: string; status: "done" | "current" | "upcoming" }[];
}) {
  return (
    <div className="flex flex-col">
      {steps.map((step, i) => (
        <div key={step.label} className="flex gap-3">
          <div className="flex flex-col items-center">
            <div
              className={cn(
                "flex size-6 shrink-0 items-center justify-center rounded-full border-2",
                step.status === "done" && "border-status-resolved bg-status-resolved text-white",
                step.status === "current" && "border-brand-500 bg-brand-50 text-brand-600",
                step.status === "upcoming" && "border-ink-200 bg-surface text-ink-300"
              )}
            >
              {step.status === "done" && <Check className="size-3.5" />}
              {step.status === "current" && <Loader2 className="size-3.5 animate-spin" />}
              {step.status === "upcoming" && <Circle className="size-2 fill-current" />}
            </div>
            {i < steps.length - 1 && (
              <div
                className={cn(
                  "w-px flex-1 py-1",
                  step.status === "done" ? "bg-status-resolved" : "bg-ink-150"
                )}
                style={{ minHeight: 28 }}
              />
            )}
          </div>
          <div className={cn("pb-7 pt-0.5", i === steps.length - 1 && "pb-0")}>
            <p
              className={cn(
                "text-[13.5px] font-medium",
                step.status === "upcoming" ? "text-muted-foreground" : "text-foreground"
              )}
            >
              {step.label}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
