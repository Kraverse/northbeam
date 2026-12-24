import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground",
        secondary: "border-transparent bg-secondary text-secondary-foreground",
        outline: "border-border text-foreground bg-transparent",
        success: "border-transparent bg-status-resolved-bg text-status-resolved",
        warning: "border-transparent bg-status-open-bg text-status-open",
        info: "border-transparent bg-status-progress-bg text-status-progress",
        waiting: "border-transparent bg-status-waiting-bg text-status-waiting",
        critical: "border-transparent bg-status-critical-bg text-status-critical",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {
  dot?: boolean;
}

function Badge({ className, variant, dot, children, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props}>
      {dot && (
        <span
          className={cn(
            "size-1.5 rounded-full",
            variant === "success" && "bg-status-resolved",
            variant === "warning" && "bg-status-open",
            variant === "info" && "bg-status-progress",
            variant === "waiting" && "bg-status-waiting",
            variant === "critical" && "bg-status-critical",
            (!variant || variant === "default") && "bg-primary-foreground",
            variant === "secondary" && "bg-secondary-foreground",
            variant === "outline" && "bg-foreground"
          )}
        />
      )}
      {children}
    </span>
  );
}

export { Badge, badgeVariants };
