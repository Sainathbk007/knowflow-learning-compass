import { Bot, Check, ChevronDown, Loader2, Sparkles, X } from "lucide-react";
import type { ReactNode } from "react";

import { TimeAgo } from "@/components/common";
import { Button } from "@/components/ui/button";
import { useStore } from "@/lib/store";
import type { AgentRun } from "@/lib/types";
import { cn } from "@/lib/utils";

export function AgentAvatar({ className, working }: { className?: string; working?: boolean }) {
  return (
    <span className={cn("relative grid size-8 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground", className)}>
      <Sparkles className="size-4" aria-hidden />
      {working && <span className="agent-pulse absolute -right-0.5 -top-0.5 size-2.5 rounded-full border-2 border-card bg-success" />}
    </span>
  );
}

export function AgentSteps({ run, compact }: { run: AgentRun; compact?: boolean }) {
  return (
    <ol className={cn("space-y-2", compact && "space-y-1.5")}>
      {run.steps.map((s) => (
        <li key={s.label} className="flex items-center gap-2.5 text-sm">
          <span
            className={cn(
              "grid size-5 shrink-0 place-items-center rounded-full border",
              s.status === "done" && "border-success bg-success text-primary-foreground",
              s.status === "active" && "border-primary text-primary",
              s.status === "pending" && "border-border text-muted-foreground",
            )}
          >
            {s.status === "done" ? (
              <Check className="size-3" aria-hidden />
            ) : s.status === "active" ? (
              <Loader2 className="size-3 animate-spin" aria-hidden />
            ) : (
              <span className="size-1.5 rounded-full bg-current" />
            )}
          </span>
          <span className={cn(s.status === "pending" ? "text-muted-foreground" : "text-foreground", s.status === "active" && "font-medium")}>
            {s.label}
          </span>
          <span className="sr-only">({s.status})</span>
        </li>
      ))}
    </ol>
  );
}

/** Inline card showing the latest agent run for a given action (used inside pages while working). */
export function AgentWorkingCard({ action, title }: { action: string; title?: string }) {
  const { agentRuns } = useStore();
  const run = agentRuns.find((r) => r.action === action);
  if (!run) return null;
  return (
    <div className="card-surface border-primary/20 p-5" aria-live="polite">
      <div className="mb-4 flex items-center gap-3">
        <AgentAvatar working={run.status === "running"} />
        <div>
          <div className="text-sm font-semibold text-foreground">{title ?? run.task}</div>
          <div className="text-xs text-muted-foreground">{run.status === "running" ? "Know Flow agent is working…" : "Completed"}</div>
        </div>
      </div>
      <AgentSteps run={run} />
    </div>
  );
}

export function AgentStatusChip() {
  const { agentRuns, agentPanelOpen, setAgentPanelOpen } = useStore();
  const current = agentRuns.find((r) => r.status === "running");
  return (
    <button
      type="button"
      onClick={() => setAgentPanelOpen(!agentPanelOpen)}
      aria-expanded={agentPanelOpen}
      aria-label="Toggle agent activity panel"
      className="hidden items-center gap-2 rounded-full border bg-card px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-accent md:inline-flex"
    >
      <span className={cn("size-2 rounded-full", current ? "agent-pulse bg-primary" : "bg-success")} aria-hidden />
      <span className="max-w-44 truncate">{current ? current.task : "Agent ready"}</span>
    </button>
  );
}

export function AgentActivityPanel() {
  const { agentRuns, agentPanelOpen, setAgentPanelOpen } = useStore();
  const current = agentRuns.find((r) => r.status === "running") ?? agentRuns[0];
  const history = agentRuns.filter((r) => r !== current);
  const working = current?.status === "running";

  if (!agentPanelOpen) {
    return (
      <button
        type="button"
        onClick={() => setAgentPanelOpen(true)}
        className="card-surface fixed bottom-4 right-4 z-30 flex items-center gap-2.5 rounded-full py-1.5 pl-1.5 pr-4 shadow-lift transition-transform hover:-translate-y-0.5"
        aria-label="Open agent activity"
      >
        <AgentAvatar className="size-7" working={working} />
        <span className="max-w-52 truncate text-xs font-semibold text-foreground">
          {working ? current.task : "Agent activity"}
        </span>
      </button>
    );
  }

  return (
    <aside
      className="card-surface fixed bottom-4 right-4 z-30 w-[min(22rem,calc(100vw-2rem))] overflow-hidden shadow-lift"
      aria-label="Agent activity"
    >
      <div className="flex items-center justify-between border-b px-4 py-3">
        <div className="flex items-center gap-2.5">
          <AgentAvatar className="size-7" working={working} />
          <div>
            <div className="text-sm font-semibold text-foreground">Agent activity</div>
            <div className="text-[11px] text-muted-foreground">{working ? "Working on your learning path" : "Idle · watching for changes"}</div>
          </div>
        </div>
        <div className="flex">
          <Button variant="ghost" size="icon" className="size-7" onClick={() => setAgentPanelOpen(false)} aria-label="Collapse agent activity">
            <ChevronDown className="size-4" />
          </Button>
        </div>
      </div>
      <div className="max-h-[60vh] overflow-y-auto p-4">
        {current ? (
          <>
            <div className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
              {working ? "Current task" : "Last task"}
            </div>
            <div className="text-sm font-semibold text-foreground">{current.task}</div>
            <div className="mb-3 text-xs text-muted-foreground">Action: {current.action}</div>
            <AgentSteps run={current} compact />
          </>
        ) : (
          <p className="text-sm text-muted-foreground">
            No activity yet in this session. Upload a material, ask the tutor or take a quiz and you’ll see each step the agent takes here.
          </p>
        )}
        {history.length > 0 && (
          <div className="mt-5">
            <div className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Completed</div>
            <ul className="space-y-2">
              {history.map((r) => (
                <li key={r.id} className="flex items-start gap-2 text-xs">
                  <Check className="mt-0.5 size-3.5 shrink-0 text-success" aria-hidden />
                  <span className="flex-1 text-foreground">{r.task}</span>
                  <TimeAgo iso={r.startedAt} className="shrink-0 text-muted-foreground" />
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </aside>
  );
}

export function AgentInsightCard({
  title = "Know Flow agent",
  message,
  actions,
  footnote,
}: {
  title?: string;
  message: ReactNode;
  actions?: ReactNode;
  footnote?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden rounded-xl border border-primary/15 bg-primary-soft p-5 sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground">
          <Bot className="size-5" aria-hidden />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-primary">
            <Sparkles className="size-3.5" aria-hidden /> {title}
          </div>
          <p className="mt-1.5 text-base font-medium leading-relaxed text-foreground sm:text-lg">{message}</p>
          {actions && <div className="mt-4 flex flex-wrap gap-2">{actions}</div>}
          {footnote && <p className="mt-3 text-xs text-muted-foreground">{footnote}</p>}
        </div>
      </div>
    </section>
  );
}

export function DismissButton({ onClick, label }: { onClick: () => void; label: string }) {
  return (
    <Button variant="ghost" size="icon" className="size-7" onClick={onClick} aria-label={label}>
      <X className="size-3.5" />
    </Button>
  );
}
