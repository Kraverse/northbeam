"use client";

import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { PageHeader } from "@/components/shell/app-shell";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import {
  Sparkles,
  Send,
  FileText,
  ThumbsUp,
  ThumbsDown,
  Ticket,
  Loader2,
  CircleAlert,
} from "lucide-react";
import { getAssistantAnswer, suggestedPrompts, type AssistantAnswer } from "@/lib/assistant-data";
import { cn, initials } from "@/lib/utils";
import { currentUser } from "@/lib/mock-data";
import { toast } from "sonner";

interface Message {
  id: string;
  role: "user" | "assistant";
  text?: string;
  answer?: AssistantAnswer;
  pending?: boolean;
}

export default function AssistantPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, thinking]);

  function ask(question: string) {
    if (!question.trim() || thinking) return;
    const userMsg: Message = { id: crypto.randomUUID(), role: "user", text: question };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setThinking(true);
    setTimeout(() => {
      const answer = getAssistantAnswer(question);
      setMessages((m) => [
        ...m,
        { id: crypto.randomUUID(), role: "assistant", answer },
      ]);
      setThinking(false);
    }, 1100);
  }

  const hasStarted = messages.length > 0;

  return (
    <div className="flex h-[calc(100vh-7.5rem)] flex-col lg:h-[calc(100vh-8rem)]">
      <PageHeader
        title="Ask Northbeam"
        description="Answers come from your company's IT documents, with sources attached."
      />

      <Card className="flex min-h-0 flex-1 flex-col overflow-hidden">
        <div ref={scrollRef} className="flex-1 overflow-y-auto scrollbar-thin px-4 py-6 sm:px-8">
          {!hasStarted ? (
            <div className="mx-auto flex h-full max-w-lg flex-col items-center justify-center text-center">
              <div className="flex size-12 items-center justify-center rounded-2xl bg-brand-50">
                <Sparkles className="size-6 text-brand-600" />
              </div>
              <h2 className="mt-4 text-[17px] font-semibold tracking-[-0.01em] text-foreground">
                What do you need help with?
              </h2>
              <p className="mt-1.5 text-[13.5px] text-muted-foreground">
                Ask about VPN, software access, hardware, or anything else in Acme&apos;s IT knowledge base.
              </p>
              <div className="mt-6 grid w-full gap-2 sm:grid-cols-2">
                {suggestedPrompts.map((p) => (
                  <button
                    key={p}
                    onClick={() => ask(p)}
                    className="rounded-lg border border-border bg-surface px-3.5 py-2.5 text-left text-[13px] text-foreground transition-colors hover:border-brand-300 hover:bg-brand-50/60 cursor-pointer"
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="mx-auto max-w-2xl space-y-6">
              {messages.map((m) => (
                <MessageBubble key={m.id} message={m} />
              ))}
              {thinking && (
                <div className="flex gap-3">
                  <div className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand-50">
                    <Sparkles className="size-3.5 text-brand-600" />
                  </div>
                  <div className="flex items-center gap-2 rounded-lg bg-muted px-4 py-3 text-[13px] text-muted-foreground">
                    <Loader2 className="size-3.5 animate-spin" />
                    Searching IT documents…
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="border-t border-border bg-surface p-3 sm:p-4">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              ask(input);
            }}
            className="mx-auto flex max-w-2xl items-end gap-2"
          >
            <Textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  ask(input);
                }
              }}
              placeholder="Ask a question about IT, software, or access…"
              rows={1}
              className="min-h-10 resize-none"
            />
            <Button type="submit" size="icon" disabled={thinking || !input.trim()}>
              <Send className="size-4" />
            </Button>
          </form>
        </div>
      </Card>
    </div>
  );
}

function MessageBubble({ message }: { message: Message }) {
  if (message.role === "user") {
    return (
      <div className="flex justify-end gap-3">
        <div className="max-w-[85%] rounded-lg rounded-tr-sm bg-primary px-4 py-2.5 text-[13.5px] text-primary-foreground">
          {message.text}
        </div>
        <Avatar className="size-7 shrink-0">
          <AvatarFallback className="text-[10px]">{initials(currentUser.employee.name)}</AvatarFallback>
        </Avatar>
      </div>
    );
  }

  const a = message.answer!;

  return (
    <div className="flex gap-3">
      <div className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand-50">
        <Sparkles className="size-3.5 text-brand-600" />
      </div>
      <div className="max-w-[88%] space-y-3">
        <div
          className={cn(
            "rounded-lg rounded-tl-sm px-4 py-3 text-[13.5px] leading-relaxed",
            a.confidence === "none" ? "bg-status-open-bg text-ink-800" : "bg-muted text-foreground"
          )}
        >
          {a.confidence === "none" && (
            <div className="mb-2 flex items-center gap-1.5 text-[12px] font-medium text-status-open">
              <CircleAlert className="size-3.5" /> Outside what I can help with
            </div>
          )}
          {a.body}
        </div>

        {a.sources.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {a.sources.map((s, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-2.5 py-1 text-[11.5px] text-muted-foreground"
                title={s.snippet}
              >
                <FileText className="size-3" />
                {s.title}
              </span>
            ))}
          </div>
        )}

        {a.confidence === "low" || a.confidence === "none" ? (
          <CreateTicketPrompt />
        ) : (
          <div className="flex items-center gap-1 text-ink-300">
            <FeedbackButtons />
            <span className="mx-1 text-[11.5px]">Was this helpful?</span>
          </div>
        )}
      </div>
    </div>
  );
}

function FeedbackButtons() {
  const [state, setState] = useState<"up" | "down" | null>(null);
  return (
    <div className="flex items-center gap-0.5">
      <button
        onClick={() => {
          setState("up");
          toast.success("Thanks for the feedback.");
        }}
        className={cn(
          "flex size-6 items-center justify-center rounded-md hover:bg-muted cursor-pointer",
          state === "up" && "bg-status-resolved-bg text-status-resolved"
        )}
      >
        <ThumbsUp className="size-3.5" />
      </button>
      <button
        onClick={() => {
          setState("down");
          toast("Thanks — flagged this answer for review.");
        }}
        className={cn(
          "flex size-6 items-center justify-center rounded-md hover:bg-muted cursor-pointer",
          state === "down" && "bg-status-critical-bg text-status-critical"
        )}
      >
        <ThumbsDown className="size-3.5" />
      </button>
    </div>
  );
}

function CreateTicketPrompt() {
  return (
    <div className="flex flex-col items-start gap-2 rounded-lg border border-dashed border-border px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-[12.5px] text-muted-foreground">
        Didn&apos;t find what you needed? Open a ticket and a human will take a look.
      </p>
      <Button variant="outline" size="sm" asChild className="shrink-0">
        <Link href="/employee/tickets/new">
          <Ticket className="size-3.5" /> Create ticket
        </Link>
      </Button>
    </div>
  );
}
