import { useState } from "react";
import { ChevronLeft, ChevronRight, Send, X } from "lucide-react";

import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import type { QuizAnswer, QuizQuestion } from "@/lib/types";
import { cn } from "@/lib/utils";

const TYPE_LABEL = { mcq: "Multiple choice", truefalse: "True / false", short: "Short answer", long: "Long answer" } as const;

export function QuizRunner({
  questions,
  subject,
  onSubmit,
  onCancel,
}: {
  questions: QuizQuestion[];
  subject: string;
  onSubmit: (answers: Record<string, QuizAnswer>) => void;
  onCancel: () => void;
}) {
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, QuizAnswer>>({});
  const [confirm, setConfirm] = useState(false);
  const q = questions[idx] as QuizQuestion;
  const isAnswered = (qq: QuizQuestion) => answers[qq.id] !== undefined && answers[qq.id] !== "";
  const answered = questions.filter(isAnswered).length;
  const setAnswer = (v: QuizAnswer) => setAnswers((a) => ({ ...a, [q.id]: v }));

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_260px]">
      <section className="card-surface p-5 sm:p-7" aria-label={`Question ${idx + 1} of ${questions.length}`}>
        <div className="flex items-center justify-between gap-3">
          <div className="text-xs font-semibold text-muted-foreground">
            {subject} · {q.topic}
          </div>
          <Button variant="ghost" size="sm" onClick={onCancel}>
            <X className="size-4" /> Exit
          </Button>
        </div>
        <div className="mt-3 flex items-center gap-3">
          <Progress value={(answered / questions.length) * 100} className="h-2" aria-label="Quiz progress" />
          <span className="shrink-0 text-xs font-medium text-muted-foreground">
            {answered}/{questions.length} answered
          </span>
        </div>

        <div className="mt-8">
          <div className="text-xs font-semibold uppercase tracking-wide text-primary">
            Question {idx + 1} · {TYPE_LABEL[q.type]}
          </div>
          <h2 className="mt-2 text-lg font-semibold leading-snug text-foreground">{q.prompt}</h2>
        </div>

        <div className="mt-6">
          {q.options ? (
            <div className="grid gap-2" role="radiogroup" aria-label="Answer options">
              {q.options.map((opt, i) => {
                const on = answers[q.id] === i;
                return (
                  <button
                    key={opt}
                    type="button"
                    role="radio"
                    aria-checked={on}
                    onClick={() => setAnswer(i)}
                    className={cn(
                      "flex items-center gap-3 rounded-lg border px-4 py-3 text-left text-sm transition-colors",
                      on ? "border-primary bg-primary-soft font-medium text-foreground" : "bg-card text-foreground hover:bg-muted",
                    )}
                  >
                    <span className={cn("grid size-6 shrink-0 place-items-center rounded-full border text-xs font-bold", on ? "border-primary bg-primary text-primary-foreground" : "text-muted-foreground")}>
                      {String.fromCharCode(65 + i)}
                    </span>
                    {opt}
                  </button>
                );
              })}
            </div>
          ) : (
            <Textarea
              value={(answers[q.id] as string | undefined) ?? ""}
              onChange={(e) => setAnswer(e.target.value)}
              rows={q.type === "long" ? 7 : 3}
              placeholder={q.type === "long" ? "Write a detailed answer…" : "Write a short answer…"}
              aria-label="Your answer"
            />
          )}
        </div>

        <div className="mt-8 flex items-center justify-between border-t pt-5">
          <Button variant="outline" onClick={() => setIdx((i) => i - 1)} disabled={idx === 0}>
            <ChevronLeft className="size-4" /> Previous
          </Button>
          {idx < questions.length - 1 ? (
            <Button onClick={() => setIdx((i) => i + 1)}>
              Next <ChevronRight className="size-4" />
            </Button>
          ) : (
            <Button onClick={() => (answered < questions.length ? setConfirm(true) : onSubmit(answers))}>
              <Send className="size-4" /> Submit assessment
            </Button>
          )}
        </div>
      </section>

      <aside className="card-surface h-fit p-5" aria-label="Question navigation">
        <div className="text-sm font-semibold text-foreground">Questions</div>
        <div className="mt-3 grid grid-cols-5 gap-2">
          {questions.map((qq, i) => (
            <button
              key={qq.id}
              type="button"
              onClick={() => setIdx(i)}
              aria-label={`Go to question ${i + 1}${isAnswered(qq) ? ", answered" : ""}`}
              aria-current={i === idx}
              className={cn(
                "grid aspect-square place-items-center rounded-lg border text-sm font-semibold transition-colors",
                i === idx ? "border-primary ring-2 ring-primary/25" : "",
                isAnswered(qq) ? "bg-primary text-primary-foreground" : "bg-card text-muted-foreground hover:bg-muted",
              )}
            >
              {i + 1}
            </button>
          ))}
        </div>
        <div className="mt-4 space-y-1.5 text-xs text-muted-foreground">
          <div className="flex items-center gap-2"><span className="size-3 rounded bg-primary" /> Answered</div>
          <div className="flex items-center gap-2"><span className="size-3 rounded border bg-card" /> Not answered</div>
        </div>
        <Button className="mt-5 w-full" variant="outline" onClick={() => (answered < questions.length ? setConfirm(true) : onSubmit(answers))}>
          Submit now
        </Button>
      </aside>

      <AlertDialog open={confirm} onOpenChange={setConfirm}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Submit with unanswered questions?</AlertDialogTitle>
            <AlertDialogDescription>
              {questions.length - answered} question{questions.length - answered > 1 ? "s are" : " is"} unanswered and will be marked incorrect.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep answering</AlertDialogCancel>
            <AlertDialogAction onClick={() => onSubmit(answers)}>Submit anyway</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
