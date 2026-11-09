import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";

import { AgentWorkingCard } from "@/components/agent/Agent";
import { PageHeader } from "@/components/common";
import { QuizResults } from "@/components/practice/QuizResults";
import { QuizRunner } from "@/components/practice/QuizRunner";
import { QuizSetup } from "@/components/practice/QuizSetup";
import { useStore, uid } from "@/lib/store";
import { pageHead } from "@/lib/seo";
import type { QuizAnswer, QuizQuestion, QuizResult } from "@/lib/types";
import { evaluateQuiz, generateQuiz, type QuizConfig } from "@/services/agent";

export const Route = createFileRoute("/_learner/practice")({
  validateSearch: (s: Record<string, unknown>): { subject?: string | undefined } => ({
    subject: typeof s["subject"] === "string" ? s["subject"] : undefined,
  }),
  head: () => pageHead("Practice & Assessments", "Generate adaptive quizzes, answer questions and see topic-wise results with explanations."),
  component: PracticePage,
});

type Stage = "setup" | "generating" | "taking" | "evaluating" | "results";

function PracticePage() {
  const search = Route.useSearch();
  const { runAgent, addQuizResult, addTasks, notify, markPlanUpdated } = useStore();
  const [stage, setStage] = useState<Stage>("setup");
  const [config, setConfig] = useState<QuizConfig | null>(null);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [result, setResult] = useState<QuizResult | null>(null);

  const start = async (cfg: QuizConfig) => {
    setConfig(cfg);
    setStage("generating");
    const agent = runAgent("Creating your assessment", "Quiz generation", [
      `Selecting ${cfg.subject} topics`,
      `Calibrating to ${cfg.difficulty.toLowerCase()} level`,
      "Assembling questions",
    ], 400);
    const qs = await generateQuiz(cfg);
    await agent;
    setQuestions(qs);
    setStage("taking");
  };

  const submit = async (answers: Record<string, QuizAnswer>) => {
    if (!config) return;
    setStage("evaluating");
    const r = evaluateQuiz(questions, answers, { subject: config.subject, difficulty: config.difficulty });
    await runAgent("Evaluating quiz results", "Quiz evaluation", ["Scoring your answers", "Finding knowledge gaps", "Updating competency scores"], 500);
    addQuizResult(r);
    setResult(r);
    setStage("results");

    // Agent follow-up: add review tasks for weak topics to the learning plan.
    const weak = r.byTopic.filter((t) => t.correct / t.total < 0.6);
    void runAgent("Updating your learning path", "Plan update", ["Comparing with previous attempts", "Re-prioritising topics", "Adding review tasks"], 450).then(() => {
      if (weak.length) {
        addTasks(
          weak.map((t) => ({
            id: uid(),
            title: `Review: ${t.topic} (missed ${t.total - t.correct} of ${t.total})`,
            topic: t.topic,
            week: 1,
            day: "Sat" as const,
            durationMin: 20,
            priority: "High" as const,
            kind: "Review" as const,
            done: false,
            addedByAgent: true,
          })),
        );
        markPlanUpdated();
      }
      notify({
        title: "Quiz evaluated",
        body: `You scored ${r.score}% on ${r.subject}.${weak.length ? ` ${weak.length} review task${weak.length > 1 ? "s" : ""} added to your plan.` : " No new gaps found."}`,
        kind: "assessment",
        link: "/plan",
      });
      toast.success(weak.length ? "Learning plan updated with review tasks" : "No new gaps — plan unchanged");
    });
  };

  return (
    <>
      <PageHeader title="Practice & Assessments" description="Generate a quiz, take it, and let the agent evaluate your answers and update your competencies." />
      {stage === "setup" && <QuizSetup defaultSubject={search.subject} onStart={start} />}
      {stage === "generating" && <div className="mx-auto max-w-lg"><AgentWorkingCard action="Quiz generation" /></div>}
      {stage === "taking" && config && <QuizRunner questions={questions} subject={config.subject} onSubmit={submit} onCancel={() => setStage("setup")} />}
      {stage === "evaluating" && <div className="mx-auto max-w-lg"><AgentWorkingCard action="Quiz evaluation" /></div>}
      {stage === "results" && result && config && (
        <QuizResults result={result} onRetake={() => void start(config)} onNew={() => setStage("setup")} />
      )}
    </>
  );
}
