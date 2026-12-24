import { Logo } from "@/components/shell/logo";
import { ShieldCheck, Sparkles, Ticket } from "lucide-react";

const highlights = [
  {
    icon: Sparkles,
    title: "Instant, cited answers",
    body: "Employees get answers from your own IT docs, with sources attached — not guesses.",
  },
  {
    icon: Ticket,
    title: "Triage that keeps up",
    body: "AI drafts a category, priority and reply for every ticket. Your team reviews, not retypes.",
  },
  {
    icon: ShieldCheck,
    title: "Access stays accountable",
    body: "Every install and permission request runs through an approval trail you can audit.",
  },
];

export function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <div className="relative hidden flex-col justify-between overflow-hidden bg-ink-950 px-12 py-10 text-white lg:flex xl:px-16">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
            backgroundSize: "28px 28px",
          }}
        />
        <div
          className="pointer-events-none absolute -right-32 -top-40 size-[480px] rounded-full opacity-25 blur-3xl"
          style={{ background: "radial-gradient(closest-side, var(--brand-500), transparent)" }}
        />

        <div className="relative z-10">
          <Logo className="[&_span]:text-white" />
        </div>

        <div className="relative z-10 max-w-md space-y-9">
          <h1 className="text-[32px] font-semibold leading-[1.15] tracking-[-0.02em]">
            The IT desk that answers before the ticket queue even sees it.
          </h1>
          <div className="space-y-6">
            {highlights.map((h) => (
              <div key={h.title} className="flex gap-3.5">
                <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-md bg-white/10">
                  <h.icon className="size-4 text-brand-300" />
                </div>
                <div>
                  <p className="text-[14px] font-medium text-white">{h.title}</p>
                  <p className="mt-0.5 text-[13px] leading-relaxed text-ink-300">{h.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="relative z-10 text-[12px] text-ink-400">
          © {new Date().getFullYear()} Northbeam. Built for internal IT teams.
        </p>
      </div>

      <div className="flex flex-col justify-center px-6 py-12 sm:px-12 lg:px-16">
        <div className="mx-auto w-full max-w-sm">
          <div className="mb-8 lg:hidden">
            <Logo />
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}
