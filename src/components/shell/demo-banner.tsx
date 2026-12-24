import { Info } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

/**
 * Persistent label shown on every role area. Required by docs/DEMO_DATA.md:
 * all data is synthetic, and simulated actions change nothing real.
 */
export function DemoBanner() {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <div
          role="status"
          aria-label="Demo workspace. Synthetic data and simulated actions."
          className="flex h-7 shrink-0 cursor-help items-center justify-center gap-2 border-b border-ink-800 bg-ink-900 px-3 text-[11px] font-semibold tracking-[0.06em] text-ink-100"
        >
          <span className="size-1.5 shrink-0 rounded-full bg-signal-500" aria-hidden="true" />
          <span className="truncate">
            DEMO WORKSPACE · SYNTHETIC DATA
            <span className="hidden sm:inline"> · SIMULATED ACTIONS</span>
          </span>
          <Info className="hidden size-3.5 shrink-0 text-ink-300 sm:block" aria-hidden="true" />
        </div>
      </TooltipTrigger>
      <TooltipContent className="max-w-xs leading-relaxed">
        This is a demonstration. All people, companies, tickets and metrics are invented. No real accounts, devices or software systems are connected, and simulated actions change nothing real.
      </TooltipContent>
    </Tooltip>
  );
}
