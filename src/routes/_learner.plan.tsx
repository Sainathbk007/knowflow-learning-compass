import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { RefreshCw, Sparkles } from "lucide-react";
import { toast } from "sonner";

import { AgentInsightCard } from "@/components/agent/Agent";
import { PageHeader, PriorityBadge, SectionCard, TimeAgo } from "@/components/common";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { useStore } from "@/lib/store";
import { pageHead } from "@/lib/seo";
import type { Weekday } from "@/lib/types";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_learner/plan")({
  head: () => pageHead("Learning Plan", "Your adaptive weekly roadmap — goals, daily tasks and priorities updated by the agent."),
  component: PlanPage,
});

const DAYS: Weekday[] = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const GOALS: Record<number, string[]> = {
  1: ["Master recursion base cases", "Revise BST operations", "Practise normalization to BCNF"],
  2: ["Learn graph representations", "Compare BFS and DFS", "Post-test on Python functions"],
};

function PlanPage() {
  const { tasks, toggleTask, planUpdatedAt, runAgent, markPlanUpdated, materials } = useStore();
  const [week, setWeek] = useState(1);
  const weekTasks = tasks.filter((t) => t.week === week);
  const done = tasks.filter((t) => t.done).length;
  const pct = tasks.length ? Math.round((done / tasks.length) * 100) : 0;
  const minutes = weekTasks.reduce((s, t) => s + t.durationMin, 0);

  const replan = async () => {
    await runAgent("Updating your learning path", "Plan update", ["Reviewing assessment results", "Checking competency changes", "Rebalancing priorities"], 500);
    markPlanUpdated();
    toast.success("Learning plan refreshed");
  };

  return (
    <>
      <PageHeader
        title="Learning Plan"
        description={<>Updated by your agent <TimeAgo iso={planUpdatedAt} /></>}
        actions={<Button variant="outline" onClick={replan}><RefreshCw className="size-4" /> Re-plan with agent</Button>}
      />
      <AgentInsightCard message="I adjust this plan automatically after every assessment and whenever your competency scores change. Recursion is your top priority this week." />
      <SectionCard className="mt-6" title="Plan progress" description={`${done} of ${tasks.length} tasks complete`}>
        <Progress value={pct} className="h-2.5" aria-label="Plan progress" />
        <div className="mt-2 text-right text-xs font-semibold text-primary">{pct}%</div>
      </SectionCard>

      <div className="mt-6 flex gap-2" role="tablist" aria-label="Weeks">
        {[1, 2].map((w) => (
          <Button key={w} role="tab" aria-selected={week === w} variant={week === w ? "default" : "outline"} size="sm" onClick={() => setWeek(w)}>Week {w}</Button>
        ))}
      </div>

      <div className="mt-4 grid gap-6 lg:grid-cols-[1fr_300px]">
        <div className="space-y-4">
          {DAYS.filter((d) => weekTasks.some((t) => t.day === d)).map((d) => (
            <SectionCard key={d} title={d} bodyClassName="p-5 pt-3">
              <ul className="space-y-3">
                {weekTasks.filter((t) => t.day === d).map((t) => {
                  const mat = materials.find((m) => m.id === t.materialId);
                  return (
                    <li key={t.id} className="flex items-start gap-3">
                      <Checkbox id={t.id} checked={t.done} onCheckedChange={() => toggleTask(t.id)} className="mt-0.5" />
                      <div className="min-w-0 flex-1">
                        <label htmlFor={t.id} className={cn("cursor-pointer text-sm text-foreground", t.done && "text-muted-foreground line-through")}>{t.title}</label>
                        <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                          <PriorityBadge priority={t.priority} /> {t.kind} · {t.durationMin} min
                          {t.addedByAgent && <span className="inline-flex items-center gap-1 text-primary"><Sparkles className="size-3" /> Added by agent</span>}
                          {mat && <Link to="/materials/$docId" params={{ docId: mat.id }} className="text-primary hover:underline">{mat.name}</Link>}
                          {t.kind === "Practice" && <Link to="/practice" className="text-primary hover:underline">Start practice</Link>}
                          {t.kind === "Tutor" && <Link to="/tutor" search={{ topic: t.topic }} className="text-primary hover:underline">Open tutor</Link>}
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </SectionCard>
          ))}
        </div>
        <div className="space-y-6">
          <SectionCard title={`Week ${week} goals`} description={`≈ ${Math.round(minutes / 60 * 10) / 10} h of study`}>
            <ul className="list-disc space-y-1.5 pl-5 text-sm text-foreground">{(GOALS[week] ?? []).map((g) => <li key={g}>{g}</li>)}</ul>
          </SectionCard>
          <SectionCard title="Recommended topics">
            <div className="flex flex-wrap gap-1.5">
              {[...new Set(weekTasks.map((t) => t.topic))].map((t) => (
                <Link key={t} to="/tutor" search={{ topic: t }} className="rounded-md bg-secondary px-2 py-1 text-xs font-medium text-secondary-foreground hover:bg-accent">{t}</Link>
              ))}
            </div>
          </SectionCard>
        </div>
      </div>
    </>
  );
}
