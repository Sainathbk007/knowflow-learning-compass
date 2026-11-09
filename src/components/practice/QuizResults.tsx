import { Link } from "@tanstack/react-router";
import { BarChart3, CheckCircle2, RotateCcw, Route as RouteIcon, XCircle, Plus } from "lucide-react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

import { AgentInsightCard } from "@/components/agent/Agent";
import { ProgressRing, SectionCard } from "@/components/common";
import { Button } from "@/components/ui/button";
import type { QuizResult } from "@/lib/types";
import { cn } from "@/lib/utils";

function formatGiven(r: QuizResult["details"][number]) {
  const { question: q, given } = r;
  if (given === undefined || given === "") return "No answer";
  if (q.options && typeof given === "number") return q.options[given];
  return String(given);
}

export function QuizResults({ result, onRetake, onNew }: { result: QuizResult; onRetake: () => void; onNew: () => void }) {
  const incorrect = result.total - result.correctCount;
  const weak = result.byTopic.filter((t) => t.correct / t.total < 0.6);
  const chart = result.byTopic.map((t) => ({ topic: t.topic, score: Math.round((t.correct / t.total) * 100) }));

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
        <section className="card-surface flex flex-col items-center p-6 text-center">
          <ProgressRing value={result.score} size={148} stroke={12} label="Score" />
          <h2 className="mt-4 text-lg font-bold text-foreground">
            {result.score >= 80 ? "Excellent work!" : result.score >= 60 ? "Good progress" : "Keep practising"}
          </h2>
          <p className="text-xs text-muted-foreground">{result.subject} · {result.difficulty}</p>
          <div className="mt-5 grid w-full grid-cols-2 gap-3">
            <div className="rounded-lg bg-success-soft p-3">
              <div className="text-xl font-bold text-success">{result.correctCount}</div>
              <div className="text-[11px] font-medium text-success">Correct</div>
            </div>
            <div className="rounded-lg bg-danger-soft p-3">
              <div className="text-xl font-bold text-destructive">{incorrect}</div>
              <div className="text-[11px] font-medium text-destructive">Incorrect</div>
            </div>
          </div>
          <div className="mt-5 grid w-full gap-2">
            <Button onClick={onRetake}><RotateCcw className="size-4" /> Retake quiz</Button>
            <Button variant="outline" onClick={onNew}><Plus className="size-4" /> New quiz</Button>
          </div>
        </section>
        <div className="space-y-6">
          <AgentInsightCard
            message={
              weak.length
                ? <>I found gaps in <strong className="text-primary">{weak.map((w) => w.topic).join(", ")}</strong>. I’ve added review tasks to your learning plan.</>
                : <>No new gaps detected — every topic in this quiz scored 60% or more. Your plan stays on track.</>
            }
            actions={
              <>
                <Button asChild size="sm"><Link to="/plan"><RouteIcon className="size-4" /> View updated plan</Link></Button>
                <Button asChild size="sm" variant="outline"><Link to="/competencies"><BarChart3 className="size-4" /> My competencies</Link></Button>
              </>
            }
          />
          <SectionCard title="Topic-wise performance">
            <div className="h-52">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chart} layout="vertical" margin={{ left: 10, right: 16 }}>
                  <CartesianGrid horizontal={false} stroke="var(--color-border)" />
                  <XAxis type="number" domain={[0, 100]} tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: "var(--color-muted-foreground)" }} />
                  <YAxis type="category" dataKey="topic" width={110} tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: "var(--color-foreground)" }} />
                  <Tooltip cursor={{ fill: "var(--color-muted)" }} contentStyle={{ background: "var(--color-popover)", border: "1px solid var(--color-border)", borderRadius: 8, fontSize: 12 }} formatter={(v: number) => [`${v}%`, "Score"]} />
                  <Bar dataKey="score" fill="var(--color-chart-1)" radius={[0, 6, 6, 0]} maxBarSize={22} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </SectionCard>
        </div>
      </div>

      <SectionCard title="Answer review" description="Explanations for every question">
        <ol className="space-y-4">
          {result.details.map((d, i) => (
            <li key={d.question.id} className={cn("rounded-lg border p-4", d.correct ? "border-success/30" : "border-destructive/30")}>
              <div className="flex items-start gap-3">
                {d.correct ? <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-success" aria-label="Correct" /> : <XCircle className="mt-0.5 size-5 shrink-0 text-destructive" aria-label="Incorrect" />}
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-semibold text-foreground">{i + 1}. {d.question.prompt}</div>
                  <div className="mt-2 grid gap-1 text-xs sm:grid-cols-2">
                    <div><span className="text-muted-foreground">Your answer: </span><span className={d.correct ? "text-success" : "text-destructive"}>{formatGiven(d)}</span></div>
                    <div><span className="text-muted-foreground">Correct answer: </span><span className="text-foreground">{d.question.modelAnswer}</span></div>
                  </div>
                  <p className="mt-2 rounded-md bg-muted/60 px-3 py-2 text-xs leading-relaxed text-muted-foreground">{d.question.explanation}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </SectionCard>
    </div>
  );
}
