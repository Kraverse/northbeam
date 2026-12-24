import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { statusLabel, statusVariant, priorityVariant, type Ticket } from "@/lib/mock-data";
import { timeAgo, cn } from "@/lib/utils";
import { ChevronRight } from "lucide-react";

export function TicketRow({ ticket, href }: { ticket: Ticket; href: string }) {
  return (
    <Link
      href={href}
      className="group flex items-center gap-4 border-b border-border px-1 py-3.5 last:border-0 hover:bg-muted/50 -mx-1 px-5 rounded-md transition-colors"
    >
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span className="font-mono text-[11.5px] text-muted-foreground">{ticket.id}</span>
          {ticket.priority === "critical" && (
            <Badge variant="critical" className="h-5 px-1.5 text-[10.5px]">
              Critical
            </Badge>
          )}
        </div>
        <p className="mt-0.5 truncate text-[14px] font-medium text-foreground group-hover:text-brand-700">
          {ticket.subject}
        </p>
        <p className="mt-0.5 text-[12px] text-muted-foreground">
          {ticket.category} · updated {timeAgo(ticket.updatedAt)}
        </p>
      </div>
      <Badge variant={statusVariant(ticket.status)} dot className="hidden sm:inline-flex shrink-0">
        {statusLabel(ticket.status)}
      </Badge>
      <ChevronRight className="size-4 shrink-0 text-ink-300 group-hover:text-ink-500" />
    </Link>
  );
}
