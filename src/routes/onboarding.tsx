import { useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { toast } from "sonner";

import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Textarea } from "@/components/ui/textarea";
import { LANGUAGES, SUBJECTS } from "@/data/mock";
import { useStore } from "@/lib/store";
import { pageHead } from "@/lib/seo";
import type { Difficulty } from "@/lib/types";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/onboarding")({
  head: () => pageHead("Get started", "Tell Know Flow AI what you are learning so the agent can build your first plan."),
  component: OnboardingPage,
});

const STEPS = ["Subjects", "Your level", "Study rhythm"];

function OnboardingPage() {
  const navigate = useNavigate();
  const { profile, updateProfile, runAgent, notify } = useStore();
  const [step, setStep] = useState(0);
  const [subjects, setSubjects] = useState<string[]>(profile.subjects);
  const [goals, setGoals] = useState(profile.goals);
  const [difficulty, setDifficulty] = useState<Difficulty>(profile.difficulty);
  const [language, setLanguage] = useState(profile.language);
  const [minutes, setMinutes] = useState(profile.dailyTargetMin);
  const [finishing, setFinishing] = useState(false);

  const toggle = (s: string) => setSubjects((cur) => (cur.includes(s) ? cur.filter((x) => x !== s) : [...cur, s]));

  const finish = async () => {
    setFinishing(true);
    updateProfile({ subjects, goals, difficulty, language, dailyTargetMin: minutes, onboarded: true });
    void navigate({ to: "/dashboard" });
    await runAgent("Building your first learning plan", "Onboarding", [
      "Reading your goals",
      "Mapping subjects to topics",
      "Scheduling daily tasks",
      "Publishing your learning plan",
    ]);
    notify({ title: "Your learning plan is ready", body: `Built around ${subjects.length} subjects and ${minutes} minutes a day.`, kind: "plan", link: "/plan" });
    toast.success("Your learning plan is ready");
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="flex items-center justify-between px-5 py-5 sm:px-10">
        <Logo />
        <span className="text-xs text-muted-foreground">
          Step {step + 1} of {STEPS.length}
        </span>
      </header>
      <main className="mx-auto max-w-xl px-5 pb-16 pt-4">
        <ol className="mb-8 flex gap-2" aria-label="Onboarding progress">
          {STEPS.map((s, i) => (
            <li key={s} className="flex-1">
              <div className={cn("h-1.5 rounded-full", i <= step ? "bg-primary" : "bg-muted")} />
              <span className={cn("mt-2 block text-xs", i === step ? "font-semibold text-foreground" : "text-muted-foreground")}>{s}</span>
            </li>
          ))}
        </ol>

        <div className="card-surface p-6 sm:p-8">
          {step === 0 && (
            <>
              <h1 className="text-xl font-bold text-foreground">What are you learning?</h1>
              <p className="mt-1 text-sm text-muted-foreground">Pick the subjects you want the agent to focus on.</p>
              <div className="mt-6 grid gap-2 sm:grid-cols-2">
                {SUBJECTS.map((s) => {
                  const on = subjects.includes(s);
                  return (
                    <button
                      key={s}
                      type="button"
                      aria-pressed={on}
                      onClick={() => toggle(s)}
                      className={cn(
                        "flex items-center justify-between rounded-lg border px-3.5 py-3 text-left text-sm font-medium transition-colors",
                        on ? "border-primary bg-primary-soft text-foreground" : "bg-card text-foreground hover:bg-muted",
                      )}
                    >
                      {s}
                      {on && <Check className="size-4 text-primary" aria-hidden />}
                    </button>
                  );
                })}
              </div>
              <div className="mt-6 space-y-1.5">
                <Label htmlFor="goals">Your learning goal</Label>
                <Textarea id="goals" value={goals} onChange={(e) => setGoals(e.target.value)} rows={3} />
              </div>
            </>
          )}
          {step === 1 && (
            <>
              <h1 className="text-xl font-bold text-foreground">Where are you starting from?</h1>
              <p className="mt-1 text-sm text-muted-foreground">The agent will calibrate quizzes and explanations to this level.</p>
              <div className="mt-6 grid gap-2">
                {(["Beginner", "Intermediate", "Advanced"] as Difficulty[]).map((d) => (
                  <button
                    key={d}
                    type="button"
                    aria-pressed={difficulty === d}
                    onClick={() => setDifficulty(d)}
                    className={cn(
                      "rounded-lg border px-4 py-3 text-left transition-colors",
                      difficulty === d ? "border-primary bg-primary-soft" : "bg-card hover:bg-muted",
                    )}
                  >
                    <div className="text-sm font-semibold text-foreground">{d}</div>
                    <div className="text-xs text-muted-foreground">
                      {d === "Beginner" ? "New to most of these topics" : d === "Intermediate" ? "Comfortable with the basics" : "Preparing for exams or interviews"}
                    </div>
                  </button>
                ))}
              </div>
              <div className="mt-6 space-y-1.5">
                <Label>Preferred language</Label>
                <Select value={language} onValueChange={setLanguage}>
                  <SelectTrigger aria-label="Preferred language"><SelectValue /></SelectTrigger>
                  <SelectContent>{LANGUAGES.map((l) => <SelectItem key={l} value={l}>{l}</SelectItem>)}</SelectContent>
                </Select>
              </div>
            </>
          )}
          {step === 2 && (
            <>
              <h1 className="text-xl font-bold text-foreground">How much time can you study each day?</h1>
              <p className="mt-1 text-sm text-muted-foreground">You can change this anytime in settings.</p>
              <div className="mt-8 text-center text-4xl font-bold text-primary">{minutes} min</div>
              <Slider className="mt-6" min={15} max={180} step={15} value={[minutes]} onValueChange={(v) => setMinutes(v[0] ?? 60)} aria-label="Daily study target in minutes" />
              <div className="mt-2 flex justify-between text-xs text-muted-foreground"><span>15 min</span><span>3 hours</span></div>
            </>
          )}

          <div className="mt-8 flex items-center justify-between">
            <Button variant="ghost" onClick={() => setStep((s) => s - 1)} disabled={step === 0}>
              <ArrowLeft className="size-4" /> Back
            </Button>
            {step < STEPS.length - 1 ? (
              <Button onClick={() => setStep((s) => s + 1)} disabled={step === 0 && subjects.length === 0}>
                Continue <ArrowRight className="size-4" />
              </Button>
            ) : (
              <Button onClick={finish} disabled={finishing}>
                Build my plan <ArrowRight className="size-4" />
              </Button>
            )}
          </div>
        </div>
        <button type="button" onClick={() => void navigate({ to: "/dashboard" })} className="mx-auto mt-6 block text-xs text-muted-foreground hover:text-foreground">
          Skip for now
        </button>
      </main>
    </div>
  );
}
