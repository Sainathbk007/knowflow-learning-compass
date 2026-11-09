/**
 * Know Flow AI agent services — MOCK IMPLEMENTATIONS.
 *
 * No AI model or backend is connected. Each function below simulates latency and returns
 * pre-written sample output so the frontend can demonstrate the learner journey.
 * Replace the bodies with real API calls when a backend is available; the signatures are
 * the contract the UI depends on.
 */
import { questionBank } from "@/data/mock";
import type {
  Citation,
  Difficulty,
  Material,
  QuestionType,
  QuizAnswer,
  QuizQuestion,
  QuizResult,
} from "@/lib/types";

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

// ---------- Tutor ----------

export type TutorMode = "default" | "simple" | "examples" | "practice";

interface TutorReply {
  content: string;
  citations: Citation[];
  followUps: string[];
}

const KB: { keys: string[]; reply: TutorReply }[] = [
  {
    keys: ["recurs", "factorial", "base case"],
    reply: {
      content:
        "**Recursion** is when a function solves a problem by calling itself on a smaller version of the same problem.\n\nEvery recursive function has two parts:\n1. **Base case** — the simplest input, answered directly (e.g. `factorial(0) = 1`).\n2. **Recursive case** — reduces the problem and calls itself (e.g. `n * factorial(n - 1)`).\n\n```python\ndef factorial(n):\n    if n == 0:        # base case\n        return 1\n    return n * factorial(n - 1)  # recursive case\n```",
      citations: [
        { materialId: "m-python-fundamentals", document: "Python Fundamentals – Unit 3.pdf", page: 21, snippet: "A recursive function calls itself on a smaller input. Every recursive function needs a base case…" },
        { materialId: "m-python-fundamentals", document: "Python Fundamentals – Unit 3.pdf", page: 23, snippet: "Tracing factorial(3): factorial(3) → 3 * factorial(2) → 3 * 2 * factorial(1)…" },
      ],
      followUps: ["How is recursion different from iteration?", "What is a RecursionError?", "Show recursion on a binary tree"],
    },
  },
  {
    keys: ["function", "argument", "scope", "lambda", "kwargs"],
    reply: {
      content:
        "A **function** is a named, reusable block of code defined with `def`. Values passed in are **arguments**; the names that receive them are **parameters**.\n\nPython looks up names using the **LEGB rule**: Local → Enclosing → Global → Built-in. A variable assigned inside a function is local unless declared `global` or `nonlocal`.",
      citations: [
        { materialId: "m-python-fundamentals", document: "Python Fundamentals – Unit 3.pdf", page: 4, snippet: "A function is a named block of reusable code introduced with the def keyword…" },
        { materialId: "m-python-fundamentals", document: "Python Fundamentals – Unit 3.pdf", page: 12, snippet: "Name resolution follows the LEGB rule…" },
      ],
      followUps: ["What are *args and **kwargs?", "Explain closures", "Quiz me on scope"],
    },
  },
  {
    keys: ["tree", "bst", "travers", "graph", "bfs", "dfs"],
    reply: {
      content:
        "In a **binary search tree**, every key in the left subtree is smaller than the node and every key in the right subtree is larger.\n\n- **In-order** traversal (left → node → right) visits keys in sorted order.\n- **BFS** explores level by level with a queue; **DFS** goes deep first with a stack or recursion.",
      citations: [
        { materialId: "m-ds-trees", document: "Trees and Graphs Lecture.pptx", page: 8, snippet: "In-order traversal of a BST visits nodes in ascending key order…" },
        { materialId: "m-ds-trees", document: "Trees and Graphs Lecture.pptx", page: 27, snippet: "BFS explores neighbours level by level using a queue…" },
      ],
      followUps: ["How do I delete a node with two children?", "When is DFS better than BFS?"],
    },
  },
  {
    keys: ["normal", "2nf", "3nf", "bcnf", "sql", "join", "acid", "transaction"],
    reply: {
      content:
        "**Normalization** organizes tables to remove redundancy and update anomalies:\n\n- **1NF** — atomic values, no repeating groups.\n- **2NF** — no partial dependency on part of a composite key.\n- **3NF** — no transitive dependency between non-key attributes.\n- **BCNF** — every determinant is a super key.",
      citations: [
        { materialId: "m-dbms-normalization", document: "DBMS Normalization Notes.docx", page: 4, snippet: "A table is in 2NF when it is in 1NF and every non-key attribute depends on the whole primary key…" },
        { materialId: "m-dbms-normalization", document: "DBMS Normalization Notes.docx", page: 9, snippet: "BCNF requires that for every functional dependency X → Y, X is a super key." },
      ],
      followUps: ["Give me a 3NF decomposition example", "How is BCNF stricter than 3NF?"],
    },
  },
  {
    keys: ["tcp", "udp", "handshake", "network", "congestion"],
    reply: {
      content:
        "**TCP** is connection-oriented and reliable: it sets up a connection with a three-way handshake (SYN → SYN-ACK → ACK), orders segments, and retransmits lost data.\n\n**UDP** is connectionless and lightweight — no handshake or delivery guarantee — which suits streaming and DNS.",
      citations: [
        { materialId: "m-networks-tcp", document: "Computer Networks – Transport Layer.pdf", page: 6, snippet: "TCP establishes a connection with SYN, SYN-ACK and ACK segments…" },
      ],
      followUps: ["Explain flow control", "What is slow start?"],
    },
  },
];

const FALLBACK: TutorReply = {
  content:
    "I couldn't find that topic in your ready materials yet. Try asking about functions, recursion, trees, normalization or TCP — or upload a document that covers it so I can ground my answer in your own notes.",
  citations: [],
  followUps: ["Explain recursion", "What is BCNF?", "Compare TCP and UDP"],
};

export async function askTutor(
  question: string,
  opts: { mode?: TutorMode; materials?: Material[] } = {},
): Promise<TutorReply> {
  await wait(1100);
  const q = question.toLowerCase();
  const match = KB.find((k) => k.keys.some((key) => q.includes(key))) ?? null;
  const base = match?.reply ?? FALLBACK;
  const ready = new Set((opts.materials ?? []).filter((m) => m.status === "Ready").map((m) => m.id));
  const citations = opts.materials ? base.citations.filter((c) => ready.has(c.materialId)) : base.citations;

  let content = base.content;
  if (match && opts.mode === "simple") {
    content = `**In simple terms:** think of it like a set of Russian nesting dolls — you keep opening a smaller one until you reach the smallest, then work your way back out.\n\n${base.content.split("\n\n")[0] ?? ""}`;
  } else if (match && opts.mode === "examples") {
    content = `Here are two everyday examples:\n\n1. **Folders inside folders** — counting all files means counting files here plus files in each sub-folder.\n2. **A queue at a ticket counter** — each step serves one person and the line gets shorter until it's empty.\n\n${base.content.split("\n\n").slice(-1)[0] ?? ""}`;
  } else if (match && opts.mode === "practice") {
    content =
      "Try these practice questions:\n\n1. What is the purpose of a base case?\n2. Trace `factorial(4)` step by step.\n3. Rewrite a recursive function as a loop — what changes?\n\nOpen **Practice & Assessments** to take a scored quiz on this topic.";
  }
  return { content, citations, followUps: base.followUps };
}

// ---------- Content Studio ----------

export const CONTENT_FORMATS = [
  "Summary",
  "Detailed notes",
  "Revision notes",
  "Flashcards",
  "FAQs",
  "Concept explanations",
  "Question bank",
  "Presentation outline",
  "Reports",
] as const;
export type ContentFormat = (typeof CONTENT_FORMATS)[number];

export interface ContentConfig {
  format: ContentFormat;
  sourceName: string;
  topic: string;
  language: string;
  tone: string;
  audience: string;
  length: "Short" | "Medium" | "Long";
  difficulty: Difficulty;
}

export async function generateContent(cfg: ContentConfig): Promise<string> {
  await wait(1600);
  const t = cfg.topic || "the selected topic";
  const header = `# ${cfg.format}: ${t}\nSource: ${cfg.sourceName} · ${cfg.difficulty} · ${cfg.tone} tone · for ${cfg.audience}\n`;
  const extra = cfg.length === "Long" ? 2 : cfg.length === "Medium" ? 1 : 0;
  const bullets = [
    `Definition: ${t} is introduced in the source as a core idea you should be able to explain in your own words.`,
    `Why it matters: it appears in most assessments for this subject and builds on earlier units.`,
    `Common mistake: confusing the rule with its exceptions — check the worked examples.`,
    `Connection: link ${t} to related concepts covered later in the material.`,
    `Exam tip: practise one problem of each type before your next quiz.`,
  ].slice(0, 3 + extra);

  switch (cfg.format) {
    case "Flashcards":
      return `${header}\n${bullets.map((b, i) => `Card ${i + 1}\nQ: ${b.split(":")[0]} of ${t}?\nA: ${b.split(":").slice(1).join(":").trim()}`).join("\n\n")}`;
    case "FAQs":
      return `${header}\n${bullets.map((b) => `Q: What should I know about the ${(b.split(":")[0] ?? "").toLowerCase()}?\nA: ${b.split(":").slice(1).join(":").trim()}`).join("\n\n")}`;
    case "Question bank":
      return `${header}\n${[1, 2, 3, 4, 5].slice(0, 3 + extra).map((n) => `${n}. (${n % 2 ? "MCQ" : "Short answer"}) Explain a key property of ${t} with an example.`).join("\n")}`;
    case "Presentation outline":
      return `${header}\nSlide 1 — Title: ${t}\nSlide 2 — Learning objectives\nSlide 3 — Core definition\nSlide 4 — Worked example\nSlide 5 — Common mistakes\n${extra ? "Slide 6 — Practice questions\nSlide 7 — Summary & next steps" : "Slide 6 — Summary"}`;
    case "Reports":
      return `${header}\n## Overview\n${t} is covered across several sections of the source.\n\n## Key findings\n${bullets.map((b) => `- ${b}`).join("\n")}\n\n## Recommendation\nSchedule a short practice set on ${t} this week.`;
    case "Revision notes":
      return `${header}\n## Quick revision\n${bullets.map((b) => `• ${b.split(":")[0]} — ${b.split(":").slice(1).join(":").trim()}`).join("\n")}\n\nRemember: review again in 3 days.`;
    default:
      return `${header}\n## Key points\n${bullets.map((b) => `- ${b}`).join("\n")}\n\n## In your own words\nWrite two sentences explaining ${t} to a classmate.`;
  }
}

// ---------- Materials ----------

export async function analyzeMaterial(name: string, subject: string): Promise<Pick<Material, "topics" | "summary" | "excerpts" | "pages">> {
  await wait(2600);
  const base = name.replace(/\.[^.]+$/, "");
  return {
    pages: 6 + (base.length % 20),
    topics: ["Key concepts", "Definitions", "Worked examples", "Practice problems"],
    summary: `Sample analysis of “${base}” for ${subject}. In a connected version the agent would extract real topics and a summary from the file contents.`,
    excerpts: [
      `Page 1 — Introduction to ${base}.`,
      "Page 3 — Definitions and key terminology.",
      "Page 5 — Worked example with step-by-step solution.",
    ],
  };
}

// ---------- Assessments ----------

export interface QuizConfig {
  subject: string;
  difficulty: Difficulty;
  count: number;
  types: QuestionType[];
}

export async function generateQuiz(cfg: QuizConfig): Promise<QuizQuestion[]> {
  await wait(1400);
  return pickQuestions(cfg);
}

/** Pure selection logic — prefers matching difficulty, falls back to any difficulty in the subject. */
export function pickQuestions(cfg: QuizConfig): QuizQuestion[] {
  const pool = questionBank.filter((q) => q.subject === cfg.subject && cfg.types.includes(q.type));
  const ranked = [...pool].sort(
    (a, b) => Number(b.difficulty === cfg.difficulty) - Number(a.difficulty === cfg.difficulty),
  );
  return ranked.slice(0, Math.max(1, cfg.count));
}

export function isAnswerCorrect(q: QuizQuestion, given: QuizAnswer): boolean {
  if (given === undefined || given === "") return false;
  if (typeof q.answer === "number") return given === q.answer;
  const text = String(given).toLowerCase();
  return q.answer.every((kw) => text.includes(kw.toLowerCase()));
}

export function evaluateQuiz(
  questions: QuizQuestion[],
  answers: Record<string, QuizAnswer>,
  meta: { subject: string; difficulty: Difficulty },
): QuizResult {
  const details = questions.map((q) => ({ question: q, given: answers[q.id], correct: isAnswerCorrect(q, answers[q.id]) }));
  const correctCount = details.filter((d) => d.correct).length;
  const topics = new Map<string, { correct: number; total: number }>();
  for (const d of details) {
    const t = topics.get(d.question.topic) ?? { correct: 0, total: 0 };
    t.total += 1;
    if (d.correct) t.correct += 1;
    topics.set(d.question.topic, t);
  }
  return {
    id: `r-${Date.now()}`,
    subject: meta.subject,
    difficulty: meta.difficulty,
    takenAt: new Date().toISOString(),
    score: questions.length ? Math.round((correctCount / questions.length) * 100) : 0,
    correctCount,
    total: questions.length,
    details,
    byTopic: [...topics.entries()].map(([topic, v]) => ({ topic, ...v })),
  };
}
