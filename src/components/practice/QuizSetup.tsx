import { useState } from "react";
import { History, Play } from "lucide-react";

import { DemoNotice, SectionCard, TimeAgo } from "@/components/common";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { SUBJECTS, questionBank } from "@/data/mock";
import { useStore } from "@/lib/store";
import type { Difficulty, QuestionType } from "@/lib/types";
import { cn } from "@/lib/utils";
import type { QuizConfig } from "@/services/agent";

const TYPES: { id: QuestionType; label: string }[] = [
  { id: "mcq", label: "Multiple choice" },
  { id: "truefalse", label: "True / false" },
  { id: "short", label: "Short answer" },
  { id: "long", label: "Long answer" },
];

export function QuizSetup({ defaultSubject, onStart }: { defaultSubject?: string | undefined; onStart: (cfg: QuizConfig) => void }) {
  const { quizHistory } = useStore();
  const [subject, setSubject] = useState<string>(defaultSubject && (SUBJECTS as readonly string[]).includes(defaultSubject) ? defaultSubject : SUBJECTS[0]);
  const [difficulty, setDifficulty] = useState<Difficulty>("Intermediate");
  const [count, setCount] = useState(5);
  const [types, setTypes] = useState<QuestionType[]>(["mcq", "truefalse", "short"]);

  const available = questionBank.filter((q) => q.subject === subject && types.includes(q.type)).length;
  const toggle = (t: QuestionType) => setTypes((cur) => (cur.includes(t) ? cur.filter((x) => x !== t) : [...cur, t]));

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
      <SectionCard title="Generate a quiz" description="The agent picks questions that target your current gaps">
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label>Topic</Label>
            <Select value={subject} onValueChange={setSubject}>
              <SelectTrigger aria-label="Topic"><SelectValue /></SelectTrigger>
              <SelectContent>{SUBJECTS.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label>Difficulty</Label>
            <div className="grid grid-cols-3 gap-1 rounded-lg border bg-muted/50 p-1" role="radiogroup" aria-label="Difficulty">
              {(["Beginner", "Intermediate", "Advanced"] as Difficulty[]).map((d) => (
                <button
                  key={d}
                  type="button"
                  role="radio"
                  aria-checked={difficulty === d}
                  onClick={() => setDifficulty(d)}
                  className={cn("rounded-md px-2 py-1.5 text-xs font-semibold transition-colors", difficulty === d ? "bg-card text-foreground shadow-card" : "text-muted-foreground hover:text-foreground")}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-3 sm:col-span-2">
            <div className="flex items-center justify-between">
              <Label>Number of questions</Label>
              <span className="text-sm font-semibold text-primary">{count}</span>
            </div>
            <Slider min={1} max={10} step={1} value={[count]} onValueChange={(v) => setCount(v[0] ?? 5)} aria-label="Number of questions" />
          </div>
          <div className="space-y-2 sm:col-span-2">
            <Label>Question types</Label>
            <div className="flex flex-wrap gap-2">
              {TYPES.map((t) => {
                const on = types.includes(t.id);
                return (
                  <button
                    key={t.id}
                    type="button"
                    aria-pressed={on}
                    onClick={() => toggle(t.id)}
                    className={cn("rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors", on ? "border-primary bg-primary-soft text-primary" : "bg-card text-muted-foreground hover:text-foreground")}
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
        <div className="mt-6 flex flex-col gap-3 border-t pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted-foreground">
            {available === 0
              ? "No sample questions match these types — select another type."
              : `${Math.min(available, count)} question${Math.min(available, count) > 1 ? "s" : ""} available in the sample bank for this selection.`}
          </p>
          <Button onClick={() => onStart({ subject, difficulty, count, types })} disabled={types.length === 0 || available === 0}>
            <Play className="size-4" /> Start quiz
          </Button>
        </div>
        <div className="mt-4">
          <DemoNotice>Questions come from a built-in sample bank. Short and long answers are scored by keyword matching.</DemoNotice>
        </div>
      </SectionCard>

      <SectionCard title="Recent attempts" description="This session">
        {quizHistory.length === 0 ? (
          <div className="flex flex-col items-center py-6 text-center text-sm text-muted-foreground">
            <History className="mb-2 size-5" aria-hidden /> No attempts yet. Your results will be listed here.
          </div>
        ) : (
          <ul className="space-y-3">
            {quizHistory.slice(0, 6).map((r) => (
              <li key={r.id} className="flex items-center justify-between gap-3 rounded-lg border p-3">
                <div className="min-w-0">
                  <div className="truncate text-sm font-medium text-foreground">{r.subject}</div>
                  <div className="text-xs text-muted-foreground">
                    {r.difficulty} · <TimeAgo iso={r.takenAt} />
                  </div>
                </div>
                <span className={cn("rounded-full px-2 py-0.5 text-xs font-bold", r.score >= 70 ? "bg-success-soft text-success" : r.score >= 50 ? "bg-warning-soft text-warning" : "bg-danger-soft text-destructive")}>
                  {r.score}%
                </span>
              </li>
            ))}
          </ul>
        )}
      </SectionCard>
    </div>
  );
}
