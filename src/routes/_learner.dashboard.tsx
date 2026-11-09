import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, CheckCircle2, Clock, Flame, PlayCircle, Sparkles, Target, Trophy } from "lucide-react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

import { AgentInsightCard } from "@/components/agent/Agent";
import { FileTypeIcon, MasteryBar, PageHeader, PriorityBadge, SampleBadge, SectionCard, StatCard, StatusBadge, TimeAgo } from "@/components/common";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { recommendations, sampleStats, subjectMastery, weeklyActivity } from "@/data/mock";
import { greeting } from "@/lib/format";
import { useStore } from "@/lib/store";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/_learner/dashboard")({
  head: () => pageHead("Dashboard", "Your learning progress, competency score, streak and the agent’s next recommendation."),
  component: DashboardPage,
});

const tooltipStyle = {
  background: "var(--color-popover)",
  border: "1px solid var(--color-border)",
  borderRadius: 8,
  fontSize: 12,
  color: "var(--color-popover-foreground)",
};

function DashboardPage() {
  const { profile, materials, tasks, toggleTask, quizHistory } = useStore();
  const [hello, setHello] = useState("Welcome back");
  useEffect(() => setHello(greeting()), []);

  const pending = tasks.filter((t) => !t.done).slice(0, 5);
  const weekTasks = tasks.filter((t) => t.week === 1);
  const weekDone = weekTasks.filter((t) => t.done).length;
  const recent = materials.slice(0, 4);
  const firstName = profile.name.split(" ")[0];

  return (
    <>
      <PageHeader
        title={`${hello}, ${firstName}`}
        description={`You’ve completed ${weekDone} of ${weekTasks.length} tasks this week. Keep the streak going.`}
        actions={<SampleBadge label="Sample analytics" />}
      />

      {!profile.onboarded && (
        <div className="mb-6 flex flex-col gap-3 rounded-xl border border-dashed border-primary/40 bg-card p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <Target className="size-5 text-primary" aria-hidden />
            <div>
              <div className="text-sm font-semibold text-foreground">Finish setting up your profile</div>
              <div className="text-xs text-muted-foreground">Tell the agent your subjects and study time so it can tailor your plan.</div>
            </div>
          </div>
          <Button asChild size="sm" variant="outline">
            <Link to="/onboarding">Start onboarding</Link>
          </Button>
        </div>
      )}

      <AgentInsightCard
        message={
          <>
            You are improving in <strong className="text-primary">Python fundamentals</strong>. Your next recommended focus is{" "}
            <strong className="text-primary">functions and recursion</strong>.
          </>
        }
        actions={
          <>
            <Button asChild>
              <Link to="/tutor" search={{ topic: "Recursion" }}>
                <Sparkles className="size-4" /> Start focus session
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/plan">View learning plan</Link>
            </Button>
          </>
        }
        footnote="Based on your last 3 assessments and topic mastery (sample data)."
      />

      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Overall competency" value={`${sampleStats.overallScore}%`} hint="+6% in the last 30 days" icon={Trophy} />
        <StatCard label="Study hours" value={sampleStats.studyHours} hint="7.2 h this week" icon={Clock} tone="info" />
        <StatCard label="Assessments completed" value={sampleStats.assessmentsCompleted + quizHistory.length} hint={`${quizHistory.length} taken this session`} icon={CheckCircle2} tone="success" />
        <StatCard label="Learning streak" value={`${sampleStats.streakDays} days`} hint="Best: 14 days" icon={Flame} tone="warning" />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <SectionCard className="lg:col-span-2" title="Weekly learning activity" description="Minutes studied per day" action={<SampleBadge />}>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyActivity} margin={{ left: -20, right: 8, top: 8 }}>
                <CartesianGrid vertical={false} stroke="var(--color-border)" />
                <XAxis dataKey="day" tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: "var(--color-muted-foreground)" }} />
                <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: "var(--color-muted-foreground)" }} />
                <Tooltip cursor={{ fill: "var(--color-muted)" }} contentStyle={tooltipStyle} formatter={(v: number) => [`${v} min`, "Studied"]} />
                <Bar dataKey="minutes" fill="var(--color-chart-1)" radius={[6, 6, 0, 0]} maxBarSize={38} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </SectionCard>

        <SectionCard title="Continue learning" description="Picked up from your last session">
          <div className="rounded-lg bg-secondary p-4">
            <div className="text-xs font-semibold text-secondary-foreground">Python Programming · Unit 3</div>
            <div className="mt-1 text-sm font-semibold text-foreground">Recursion and base cases</div>
            <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
              <span>Page 21 of 42</span>
              <span>50%</span>
            </div>
            <MasteryBar value={50} className="mt-1.5" />
          </div>
          <div className="mt-4 grid gap-2">
            <Button asChild>
              <Link to="/materials/$docId" params={{ docId: "m-python-fundamentals" }}>
                <PlayCircle className="size-4" /> Resume reading
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/practice" search={{ subject: "Python Programming" }}>Quick practice quiz</Link>
            </Button>
          </div>
        </SectionCard>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <SectionCard title="Topic-wise progress" action={<Link to="/competencies" className="text-xs font-semibold text-primary hover:underline">Details</Link>}>
          <ul className="space-y-4">
            {subjectMastery.map((s) => (
              <li key={s.subject}>
                <div className="mb-1.5 flex items-center justify-between text-sm">
                  <span className="font-medium text-foreground">{s.subject}</span>
                  <span className="text-xs text-muted-foreground">
                    {s.mastery}% <span className="text-success">+{s.change}</span>
                  </span>
                </div>
                <MasteryBar value={s.mastery} />
              </li>
            ))}
          </ul>
        </SectionCard>

        <SectionCard title="Pending tasks" description={`${tasks.filter((t) => !t.done).length} open in your plan`} action={<Link to="/plan" className="text-xs font-semibold text-primary hover:underline">Open plan</Link>}>
          {pending.length === 0 ? (
            <p className="py-6 text-center text-sm text-muted-foreground">All tasks done — great work!</p>
          ) : (
            <ul className="space-y-3">
              {pending.map((t) => (
                <li key={t.id} className="flex items-start gap-3">
                  <Checkbox id={`dash-${t.id}`} checked={t.done} onCheckedChange={() => toggleTask(t.id)} className="mt-0.5" />
                  <label htmlFor={`dash-${t.id}`} className="min-w-0 flex-1 cursor-pointer">
                    <div className="text-sm text-foreground">{t.title}</div>
                    <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
                      <PriorityBadge priority={t.priority} /> {t.day} · {t.durationMin} min
                    </div>
                  </label>
                </li>
              ))}
            </ul>
          )}
        </SectionCard>

        <SectionCard title="Recent materials" action={<Link to="/materials" className="text-xs font-semibold text-primary hover:underline">All materials</Link>}>
          <ul className="space-y-1">
            {recent.map((m) => (
              <li key={m.id}>
                <Link to="/materials/$docId" params={{ docId: m.id }} className="flex items-center gap-3 rounded-lg p-2 transition-colors hover:bg-muted">
                  <FileTypeIcon type={m.type} className="size-9" />
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-medium text-foreground">{m.name}</div>
                    <TimeAgo iso={m.uploadedAt} className="text-xs text-muted-foreground" />
                  </div>
                  <StatusBadge status={m.status} />
                </Link>
              </li>
            ))}
          </ul>
        </SectionCard>
      </div>

      <SectionCard className="mt-6" title="Recommended by your agent" description="Next best actions based on your competency gaps">
        <div className="grid gap-4 md:grid-cols-3">
          {recommendations.map((r) => (
            <div key={r.id} className="interactive-lift flex flex-col rounded-lg border p-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                <BookOpen className="size-4 text-primary" aria-hidden /> {r.title}
              </div>
              <p className="mt-1.5 flex-1 text-xs text-muted-foreground">{r.reason}</p>
              <Button asChild variant="ghost" size="sm" className="mt-3 justify-start px-0 text-primary hover:bg-transparent">
                <Link to={r.to}>
                  {r.action} <ArrowRight className="size-3.5" />
                </Link>
              </Button>
            </div>
          ))}
        </div>
      </SectionCard>
    </>
  );
}
