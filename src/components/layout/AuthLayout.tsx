import type { ReactNode } from "react";
import { CheckCircle2 } from "lucide-react";

import { Logo } from "@/components/brand/Logo";

const POINTS = [
  "Upload notes, slides and PDFs — the agent maps every topic",
  "Ask questions and get answers cited to the page",
  "Practise with adaptive quizzes and track your mastery",
  "Follow a plan that updates itself after every assessment",
];

export function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-[1.05fr_1fr]">
      <aside className="relative hidden flex-col justify-between overflow-hidden bg-primary p-10 text-primary-foreground lg:flex">
        <div className="flex items-center gap-2.5">
          <span className="grid size-9 place-items-center rounded-lg bg-primary-foreground/15">
            <svg viewBox="0 0 24 24" className="size-5" fill="none" aria-hidden>
              <path d="M5 6.5v11M5 12c4 0 6-6.5 14-6.5M5 12c4 0 6 6.5 14 6.5M5 12h12.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </span>
          <span className="text-lg font-bold tracking-tight">Know Flow AI</span>
        </div>
        <div className="max-w-md">
          <h2 className="text-3xl font-bold leading-tight tracking-tight">One learning agent for your whole study journey.</h2>
          <ul className="mt-8 space-y-4">
            {POINTS.map((p) => (
              <li key={p} className="flex gap-3 text-sm opacity-90">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0" aria-hidden />
                {p}
              </li>
            ))}
          </ul>
        </div>
        <p className="text-xs opacity-70">Prototype · sample data only</p>
        <div className="pointer-events-none absolute -bottom-32 -right-32 size-96 rounded-full border border-primary-foreground/10" aria-hidden />
        <div className="pointer-events-none absolute -bottom-16 -right-16 size-64 rounded-full border border-primary-foreground/10" aria-hidden />
      </aside>
      <main className="flex items-center justify-center px-5 py-10">
        <div className="w-full max-w-sm">
          <Logo className="mb-8 lg:hidden" />
          {children}
        </div>
      </main>
    </div>
  );
}
