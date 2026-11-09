import { createFileRoute } from "@tanstack/react-router";
import { TrendingDown, TrendingUp } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { MasteryBar, PageHeader, ProgressRing, SampleBadge, SectionCard } from "@/components/common";
import { assessmentTrend, heatmap, improvementHistory, prePost, sampleStats, subjectMastery, topicMastery } from "@/data/mock";
import { masteryLevel, shortDate } from "@/lib/format";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/_learner/competencies")({
  head: () => pageHead("My Competencies", "Topic mastery, knowledge gaps, assessment trends and pre/post-test comparisons."),
  component: CompetenciesPage,
});

const tip = { background: "var(--color-popover)", border: "1px solid var(--color-border)", borderRadius: 8, fontSize: 12 };
const axis = { fontSize: 12, fill: "var(--color-muted-foreground)" };

function CompetenciesPage() {
  const groups = (["Strong", "Developing", "Weak"] as const).map((g) => ({ g, items: topicMastery.filter((t) => masteryLevel(t.mastery) === g) }));
  return (
    <>
      <PageHeader title="My Competencies" description="How your mastery is developing across subjects and skills." actions={<SampleBadge label="Sample analytics" />} />
      <div className="grid gap-6 lg:grid-cols-[300px_1fr_1fr]">
        <SectionCard title="Overall competency">
          <div className="flex flex-col items-center">
            <ProgressRing value={sampleStats.overallScore} size={150} stroke={12} label="Overall" />
            <p className="mt-3 text-center text-xs text-muted-foreground">+6% in the last 30 days</p>
          </div>
        </SectionCard>
        <SectionCard title="Subject profile" className="lg:col-span-2">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={subjectMastery}>
                <PolarGrid stroke="var(--color-border)" />
                <PolarAngleAxis dataKey="short" tick={axis} />
                <Radar dataKey="mastery" stroke="var(--color-chart-1)" fill="var(--color-chart-1)" fillOpacity={0.25} />
                <Tooltip contentStyle={tip} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </SectionCard>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-3">
        {groups.map(({ g, items }) => (
          <SectionCard key={g} title={`${g} topics`} description={`${items.length} topics`}>
            <ul className="space-y-3">
              {items.map((t) => (
                <li key={t.topic}>
                  <div className="mb-1 flex justify-between text-sm"><span className="text-foreground">{t.topic}</span><span className="text-xs text-muted-foreground">{t.mastery}%</span></div>
                  <MasteryBar value={t.mastery} />
                </li>
              ))}
            </ul>
          </SectionCard>
        ))}
      </div>

      <SectionCard className="mt-6" title="Knowledge-gap heatmap" description="Mastery by subject and skill — lighter cells are gaps">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[520px] border-separate border-spacing-1 text-xs">
            <thead><tr><th />{heatmap.skills.map((s) => <th key={s} className="px-1 py-1 font-medium text-muted-foreground">{s}</th>)}</tr></thead>
            <tbody>
              {heatmap.subjects.map((sub, i) => (
                <tr key={sub}>
                  <th className="pr-2 text-left font-semibold text-foreground">{sub}</th>
                  {(heatmap.values[i] ?? []).map((v, j) => (
                    <td key={j} className="h-10 rounded-md text-center font-semibold" style={{ background: `color-mix(in oklab, var(--color-primary) ${Math.round(v * 0.85)}%, var(--color-card))`, color: v > 60 ? "var(--color-primary-foreground)" : "var(--color-foreground)" }}>
                      {v}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <SectionCard title="Assessment performance trend">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={assessmentTrend} margin={{ left: -20, right: 8 }}>
                <CartesianGrid vertical={false} stroke="var(--color-border)" />
                <XAxis dataKey="attempt" tick={axis} tickLine={false} axisLine={false} />
                <YAxis domain={[40, 100]} tick={axis} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={tip} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Line type="monotone" dataKey="score" name="Your score" stroke="var(--color-chart-1)" strokeWidth={2.5} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="average" name="Cohort average" stroke="var(--color-chart-2)" strokeDasharray="4 4" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </SectionCard>
        <SectionCard title="Pre-test vs post-test">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={prePost} margin={{ left: -20, right: 8 }}>
                <CartesianGrid vertical={false} stroke="var(--color-border)" />
                <XAxis dataKey="subject" tick={axis} tickLine={false} axisLine={false} />
                <YAxis tick={axis} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={tip} cursor={{ fill: "var(--color-muted)" }} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="pre" name="Pre-test" fill="var(--color-chart-2)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="post" name="Post-test" fill="var(--color-chart-1)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </SectionCard>
      </div>

      <SectionCard className="mt-6" title="Recent improvement history">
        <ol className="space-y-4">
          {improvementHistory.map((h) => (
            <li key={h.title} className="flex gap-3">
              <span className={`grid size-8 shrink-0 place-items-center rounded-full ${h.delta >= 0 ? "bg-success-soft text-success" : "bg-danger-soft text-destructive"}`}>
                {h.delta >= 0 ? <TrendingUp className="size-4" /> : <TrendingDown className="size-4" />}
              </span>
              <div>
                <div className="text-sm font-semibold text-foreground">{h.title}</div>
                <div className="text-xs text-muted-foreground">{h.detail} · {shortDate(h.date)}</div>
              </div>
            </li>
          ))}
        </ol>
      </SectionCard>
    </>
  );
}
