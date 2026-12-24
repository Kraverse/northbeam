import { cn } from "@/lib/utils";

export function Logo({ className, iconOnly }: { className?: string; iconOnly?: boolean }) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        className="shrink-0"
        aria-hidden="true"
      >
        <rect width="24" height="24" rx="6" fill="var(--brand-600)" />
        <path
          d="M7 16.5V7.5L13.2 14.2V7.5"
          stroke="white"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M16.2 7.5V16.5" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="16.2" cy="7" r="1.1" fill="var(--signal-500)" />
      </svg>
      {!iconOnly && (
        <span className="text-[15px] font-semibold tracking-[-0.01em] text-foreground">
          Northbeam
        </span>
      )}
    </div>
  );
}
