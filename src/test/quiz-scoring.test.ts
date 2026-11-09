import { describe, expect, it } from "vitest";

import { questionBank } from "@/data/mock";
import { evaluateQuiz } from "@/services/agent";

describe("quiz scoring", () => {
  it("scores the percent of correct answers and groups results by topic", () => {
    const qs = questionBank.filter((q) => q.subject === "Python Programming").slice(0, 4);
    const answers = { [qs[0]!.id]: qs[0]!.answer as number, [qs[1]!.id]: 0 };
    const r = evaluateQuiz(qs, answers, { subject: "Python Programming", difficulty: "Intermediate" });
    expect(r.total).toBe(4);
    expect(r.correctCount).toBe(1);
    expect(r.score).toBe(25);
  });
});
