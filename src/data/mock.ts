/**
 * Illustrative sample data for the Know Flow AI prototype.
 * All values are made up to demonstrate the learner journey; nothing here is real learner data.
 */
import type {
  AppNotification,
  Conversation,
  LearningTask,
  Material,
  Profile,
  QuizQuestion,
} from "@/lib/types";

export const SUBJECTS = [
  "Python Programming",
  "Data Structures",
  "Database Management Systems",
  "Computer Networks",
  "Artificial Intelligence",
] as const;

export const LANGUAGES = ["English", "Hindi", "Marathi", "Spanish", "French", "German"];

export const defaultProfile: Profile = {
  name: "Aarav Sharma",
  email: "aarav.sharma@example.com",
  goals: "Become confident in Python and data structures before my placement interviews.",
  subjects: ["Python Programming", "Data Structures", "Database Management Systems"],
  language: "English",
  difficulty: "Intermediate",
  dailyTargetMin: 60,
  theme: "light",
  notifications: { email: true, push: true, weeklyReport: true, reminders: false },
  onboarded: false,
};

const daysAgo = (d: number, h = 10) => {
  const date = new Date();
  date.setDate(date.getDate() - d);
  date.setHours(h, 0, 0, 0);
  return date.toISOString();
};
const hoursAgo = (h: number) => new Date(Date.now() - h * 3600_000).toISOString();

export const initialMaterials: Material[] = [
  {
    id: "m-python-fundamentals",
    name: "Python Fundamentals – Unit 3.pdf",
    type: "PDF",
    sizeKb: 2480,
    uploadedAt: daysAgo(1),
    status: "Ready",
    subject: "Python Programming",
    pages: 42,
    topics: ["Functions", "Recursion", "Scope & closures", "Lambda expressions", "Error handling"],
    summary:
      "Covers how Python functions are defined and called, positional vs keyword arguments, variable scope (LEGB rule), recursion with base cases, and exception handling with try/except/finally.",
    excerpts: [
      "3.1 Defining functions — A function is a named block of reusable code introduced with the def keyword. Parameters receive values from arguments at call time…",
      "3.4 Recursion — A recursive function calls itself on a smaller input. Every recursive function needs a base case that stops the recursion; without it Python raises RecursionError…",
      "3.6 Exceptions — try blocks wrap code that may fail; except clauses handle specific exception types, and finally always runs, which makes it suitable for cleanup…",
    ],
  },
  {
    id: "m-ds-trees",
    name: "Trees and Graphs Lecture.pptx",
    type: "PPTX",
    sizeKb: 5120,
    uploadedAt: daysAgo(3),
    status: "Ready",
    subject: "Data Structures",
    pages: 36,
    topics: ["Binary trees", "BST operations", "Tree traversal", "Graph representation", "BFS & DFS"],
    summary:
      "Lecture slides introducing hierarchical data structures: binary trees, binary search tree insertion and deletion, in/pre/post-order traversal, adjacency lists vs matrices, and breadth-first vs depth-first search.",
    excerpts: [
      "Slide 8 — In-order traversal of a BST visits nodes in ascending key order: left subtree, node, right subtree.",
      "Slide 19 — Adjacency lists use O(V + E) space and are preferred for sparse graphs; adjacency matrices use O(V²).",
      "Slide 27 — BFS explores neighbours level by level using a queue; DFS goes deep first using a stack or recursion.",
    ],
  },
  {
    id: "m-dbms-normalization",
    name: "DBMS Normalization Notes.docx",
    type: "DOCX",
    sizeKb: 860,
    uploadedAt: daysAgo(5),
    status: "Ready",
    subject: "Database Management Systems",
    pages: 18,
    topics: ["Functional dependencies", "1NF, 2NF, 3NF", "BCNF", "SQL joins", "Transactions & ACID"],
    summary:
      "Notes on relational design: identifying functional dependencies, decomposing tables into 1NF through BCNF to remove anomalies, SQL join types, and the ACID properties of transactions.",
    excerpts: [
      "Page 4 — A table is in 2NF when it is in 1NF and every non-key attribute depends on the whole primary key, not part of it.",
      "Page 9 — BCNF requires that for every functional dependency X → Y, X is a super key.",
      "Page 14 — Atomicity guarantees that a transaction either completes entirely or has no effect.",
    ],
  },
  {
    id: "m-networks-tcp",
    name: "Computer Networks – Transport Layer.pdf",
    type: "PDF",
    sizeKb: 3150,
    uploadedAt: daysAgo(8),
    status: "Ready",
    subject: "Computer Networks",
    pages: 28,
    topics: ["TCP vs UDP", "Three-way handshake", "Flow control", "Congestion control", "Ports & sockets"],
    summary:
      "Explains transport-layer protocols, comparing connection-oriented TCP with connectionless UDP, the three-way handshake, sliding-window flow control, and congestion control algorithms such as slow start.",
    excerpts: [
      "Page 6 — TCP establishes a connection with SYN, SYN-ACK and ACK segments before any data is exchanged.",
      "Page 15 — The receiver advertises a window size so the sender never overwhelms its buffer.",
      "Page 21 — Slow start doubles the congestion window each RTT until a threshold is reached.",
    ],
  },
  {
    id: "m-ai-search",
    name: "AI Search Algorithms.txt",
    type: "TXT",
    sizeKb: 64,
    uploadedAt: hoursAgo(5),
    status: "Processing",
    subject: "Artificial Intelligence",
    pages: 9,
    topics: [],
    summary: "",
    excerpts: [],
  },
  {
    id: "m-whiteboard",
    name: "Whiteboard – Sorting.png",
    type: "Image",
    sizeKb: 1290,
    uploadedAt: hoursAgo(26),
    status: "Failed",
    subject: "Data Structures",
    pages: 1,
    topics: [],
    summary: "",
    excerpts: [],
  },
];

export const initialTasks: LearningTask[] = [
  { id: "t1", title: "Read: Functions and arguments (Unit 3.1–3.3)", topic: "Functions", week: 1, day: "Mon", durationMin: 30, priority: "High", kind: "Read", materialId: "m-python-fundamentals", done: true },
  { id: "t2", title: "Practice: 10 MCQs on function scope", topic: "Functions", week: 1, day: "Mon", durationMin: 20, priority: "Medium", kind: "Practice", done: true },
  { id: "t3", title: "Ask the tutor: trace a recursive factorial", topic: "Recursion", week: 1, day: "Tue", durationMin: 25, priority: "High", kind: "Tutor", done: true },
  { id: "t4", title: "Read: Recursion and base cases (Unit 3.4)", topic: "Recursion", week: 1, day: "Tue", durationMin: 30, priority: "High", kind: "Read", materialId: "m-python-fundamentals", done: false },
  { id: "t5", title: "Practice: recursion quiz (medium)", topic: "Recursion", week: 1, day: "Wed", durationMin: 25, priority: "High", kind: "Practice", done: false },
  { id: "t6", title: "Review flashcards: BST operations", topic: "BST operations", week: 1, day: "Wed", durationMin: 15, priority: "Medium", kind: "Review", materialId: "m-ds-trees", done: false },
  { id: "t7", title: "Read: Tree traversal slides 6–14", topic: "Tree traversal", week: 1, day: "Thu", durationMin: 35, priority: "Medium", kind: "Read", materialId: "m-ds-trees", done: false },
  { id: "t8", title: "Practice: normalization exercises (2NF → BCNF)", topic: "BCNF", week: 1, day: "Fri", durationMin: 40, priority: "High", kind: "Practice", materialId: "m-dbms-normalization", done: false },
  { id: "t9", title: "Review: weekly revision notes", topic: "Mixed", week: 1, day: "Sat", durationMin: 30, priority: "Low", kind: "Review", done: false },
  { id: "t10", title: "Read: Graph representation (slides 17–22)", topic: "Graph representation", week: 2, day: "Mon", durationMin: 30, priority: "Medium", kind: "Read", materialId: "m-ds-trees", done: false },
  { id: "t11", title: "Practice: BFS vs DFS short answers", topic: "BFS & DFS", week: 2, day: "Tue", durationMin: 25, priority: "High", kind: "Practice", done: false },
  { id: "t12", title: "Ask the tutor: when to use SQL joins", topic: "SQL joins", week: 2, day: "Wed", durationMin: 20, priority: "Medium", kind: "Tutor", done: false },
  { id: "t13", title: "Read: TCP handshake and flow control", topic: "TCP vs UDP", week: 2, day: "Thu", durationMin: 30, priority: "Low", kind: "Read", materialId: "m-networks-tcp", done: false },
  { id: "t14", title: "Post-test: Python functions & recursion", topic: "Recursion", week: 2, day: "Fri", durationMin: 30, priority: "High", kind: "Practice", done: false },
];

export const initialNotifications: AppNotification[] = [
  { id: "n1", title: "Learning plan updated", body: "Recursion moved up to High priority after your last quiz.", createdAt: hoursAgo(2), read: false, kind: "plan", link: "/plan" },
  { id: "n2", title: "Material ready", body: "“Trees and Graphs Lecture.pptx” has been analyzed. 5 topics extracted.", createdAt: hoursAgo(20), read: false, kind: "material", link: "/materials" },
  { id: "n3", title: "Quiz evaluated", body: "You scored 72% on Python Functions. 2 knowledge gaps identified.", createdAt: hoursAgo(30), read: true, kind: "assessment", link: "/competencies" },
  { id: "n4", title: "Daily study reminder", body: "You’re 25 minutes away from today’s 60-minute target.", createdAt: hoursAgo(50), read: true, kind: "reminder", link: "/plan" },
];

// ---------- Analytics (illustrative sample) ----------

export const weeklyActivity = [
  { day: "Mon", minutes: 65, sessions: 3 },
  { day: "Tue", minutes: 48, sessions: 2 },
  { day: "Wed", minutes: 82, sessions: 4 },
  { day: "Thu", minutes: 35, sessions: 2 },
  { day: "Fri", minutes: 70, sessions: 3 },
  { day: "Sat", minutes: 95, sessions: 4 },
  { day: "Sun", minutes: 40, sessions: 2 },
];

export const subjectMastery = [
  { subject: "Python Programming", short: "Python", mastery: 78, change: 9 },
  { subject: "Data Structures", short: "DS", mastery: 64, change: 6 },
  { subject: "Database Management Systems", short: "DBMS", mastery: 58, change: 4 },
  { subject: "Computer Networks", short: "Networks", mastery: 71, change: 2 },
  { subject: "Artificial Intelligence", short: "AI", mastery: 46, change: 5 },
];

export const topicMastery = [
  { topic: "Python basics", subject: "Python Programming", mastery: 91 },
  { topic: "Functions", subject: "Python Programming", mastery: 82 },
  { topic: "Recursion", subject: "Python Programming", mastery: 54 },
  { topic: "Tree traversal", subject: "Data Structures", mastery: 76 },
  { topic: "BST operations", subject: "Data Structures", mastery: 61 },
  { topic: "Graph algorithms", subject: "Data Structures", mastery: 43 },
  { topic: "SQL joins", subject: "Database Management Systems", mastery: 72 },
  { topic: "Normalization", subject: "Database Management Systems", mastery: 48 },
  { topic: "TCP vs UDP", subject: "Computer Networks", mastery: 85 },
  { topic: "Congestion control", subject: "Computer Networks", mastery: 57 },
  { topic: "Search algorithms", subject: "Artificial Intelligence", mastery: 52 },
  { topic: "Neural networks", subject: "Artificial Intelligence", mastery: 38 },
];

export const heatmap = {
  subjects: ["Python", "DS", "DBMS", "Networks", "AI"],
  skills: ["Recall", "Understanding", "Application", "Analysis", "Problem solving"],
  // values 0-100 mastery per subject × skill
  values: [
    [92, 84, 71, 62, 58],
    [80, 70, 58, 49, 45],
    [76, 63, 52, 41, 38],
    [88, 77, 66, 54, 50],
    [65, 52, 40, 33, 29],
  ],
};

export const assessmentTrend = [
  { attempt: "Wk 1", score: 54, average: 60 },
  { attempt: "Wk 2", score: 58, average: 61 },
  { attempt: "Wk 3", score: 63, average: 62 },
  { attempt: "Wk 4", score: 61, average: 63 },
  { attempt: "Wk 5", score: 68, average: 63 },
  { attempt: "Wk 6", score: 72, average: 64 },
  { attempt: "Wk 7", score: 76, average: 65 },
];

export const prePost = [
  { subject: "Python", pre: 52, post: 78 },
  { subject: "DS", pre: 45, post: 64 },
  { subject: "DBMS", pre: 41, post: 58 },
  { subject: "Networks", pre: 60, post: 71 },
  { subject: "AI", pre: 30, post: 46 },
];

export const improvementHistory = [
  { date: daysAgo(1), title: "Functions mastery +12%", detail: "After completing the scope & closures practice set.", delta: 12 },
  { date: daysAgo(3), title: "Tree traversal moved to Strong", detail: "Scored 9/10 on the in-order vs pre-order quiz.", delta: 8 },
  { date: daysAgo(6), title: "SQL joins +7%", detail: "Tutor session on LEFT vs INNER JOIN with examples.", delta: 7 },
  { date: daysAgo(9), title: "Recursion flagged as a gap", detail: "3 of 5 recursion questions answered incorrectly.", delta: -4 },
];

export const sampleStats = {
  overallScore: 68,
  studyHours: 42.5,
  assessmentsCompleted: 17,
  streakDays: 9,
};

export const recommendations = [
  { id: "r1", title: "Strengthen recursion", reason: "Lowest score in Python (54%). Two recent quiz misses on base cases.", action: "Start a tutor session", to: "/tutor" as const },
  { id: "r2", title: "Revise normalization", reason: "2NF vs 3NF confusion detected in your last DBMS attempt.", action: "Generate revision notes", to: "/studio" as const },
  { id: "r3", title: "Take a graph algorithms quiz", reason: "No assessment on BFS/DFS yet — the agent needs a baseline.", action: "Create quiz", to: "/practice" as const },
];

export const initialConversations: Conversation[] = [
  {
    id: "c1",
    title: "Recursion vs iteration",
    updatedAt: hoursAgo(3),
    messages: [
      { id: "c1m1", role: "user", content: "Why does my recursive function hit RecursionError?" },
      {
        id: "c1m2",
        role: "agent",
        content:
          "A RecursionError means the function kept calling itself without reaching a stopping point. Check two things:\n\n1. **Base case** — is there a condition that returns without recursing?\n2. **Progress** — does each call move closer to that base case (e.g. n - 1)?\n\nPython's default recursion limit is about 1,000 calls, so even correct recursion on very large inputs can exceed it.",
        citations: [
          { materialId: "m-python-fundamentals", document: "Python Fundamentals – Unit 3.pdf", page: 21, snippet: "Every recursive function needs a base case that stops the recursion…" },
        ],
        followUps: ["Show me a factorial example", "When should I use iteration instead?"],
      },
    ],
  },
  { id: "c2", title: "BST deletion cases", updatedAt: daysAgo(2), messages: [] },
  { id: "c3", title: "2NF vs 3NF", updatedAt: daysAgo(4), messages: [] },
];

// ---------- Question bank (sample) ----------

export const questionBank: QuizQuestion[] = [
  { id: "q1", subject: "Python Programming", topic: "Functions", difficulty: "Beginner", type: "mcq", prompt: "Which keyword is used to define a function in Python?", options: ["func", "def", "function", "lambda"], answer: 1, modelAnswer: "def", explanation: "Functions are declared with def followed by the name and parameters. lambda creates anonymous single-expression functions." },
  { id: "q2", subject: "Python Programming", topic: "Recursion", difficulty: "Intermediate", type: "mcq", prompt: "What happens if a recursive function has no base case?", options: ["It returns None", "It runs once", "It raises RecursionError", "Python optimizes it into a loop"], answer: 2, modelAnswer: "It raises RecursionError", explanation: "Without a base case the call stack grows until Python's recursion limit is reached, raising RecursionError. Python does not perform tail-call optimization." },
  { id: "q3", subject: "Python Programming", topic: "Scope", difficulty: "Intermediate", type: "truefalse", prompt: "A variable assigned inside a function is local to that function by default.", options: ["True", "False"], answer: 0, modelAnswer: "True", explanation: "Assignment inside a function creates a local name unless it is declared global or nonlocal." },
  { id: "q4", subject: "Python Programming", topic: "Recursion", difficulty: "Intermediate", type: "short", prompt: "In one sentence, what are the two essential parts of a recursive function?", answer: ["base case", "recursive"], modelAnswer: "A base case that stops recursion and a recursive case that calls the function on a smaller input.", explanation: "Both parts are required: the base case terminates, and the recursive case must make progress towards it." },
  { id: "q5", subject: "Python Programming", topic: "Error handling", difficulty: "Beginner", type: "mcq", prompt: "Which block always executes, whether or not an exception occurred?", options: ["except", "else", "finally", "raise"], answer: 2, modelAnswer: "finally", explanation: "finally runs after try/except regardless of outcome, which makes it ideal for cleanup such as closing files." },
  { id: "q6", subject: "Python Programming", topic: "Functions", difficulty: "Advanced", type: "long", prompt: "Explain the difference between positional and keyword arguments, and when *args and **kwargs are useful.", answer: ["positional", "keyword", "args", "kwargs"], modelAnswer: "Positional arguments are matched by order; keyword arguments by parameter name. *args collects extra positional arguments into a tuple and **kwargs collects extra keyword arguments into a dict, useful for flexible APIs and wrappers.", explanation: "A strong answer names the matching rule for each and gives a use case for variadic parameters, e.g. decorators forwarding arguments." },
  { id: "q7", subject: "Data Structures", topic: "Tree traversal", difficulty: "Beginner", type: "mcq", prompt: "Which traversal of a binary search tree visits keys in ascending order?", options: ["Pre-order", "In-order", "Post-order", "Level-order"], answer: 1, modelAnswer: "In-order", explanation: "In-order visits left subtree, node, then right subtree — producing sorted order for a BST." },
  { id: "q8", subject: "Data Structures", topic: "Graph algorithms", difficulty: "Intermediate", type: "mcq", prompt: "Which data structure does breadth-first search rely on?", options: ["Stack", "Queue", "Heap", "Hash map"], answer: 1, modelAnswer: "Queue", explanation: "BFS processes vertices level by level using a FIFO queue. DFS uses a stack (or recursion)." },
  { id: "q9", subject: "Data Structures", topic: "BST operations", difficulty: "Intermediate", type: "truefalse", prompt: "Searching a balanced BST takes O(log n) time.", options: ["True", "False"], answer: 0, modelAnswer: "True", explanation: "Each comparison halves the remaining search space in a balanced tree." },
  { id: "q10", subject: "Data Structures", topic: "Graph algorithms", difficulty: "Advanced", type: "short", prompt: "When is an adjacency list preferred over an adjacency matrix?", answer: ["sparse"], modelAnswer: "For sparse graphs, because it uses O(V + E) space instead of O(V²).", explanation: "Matrices waste space when most vertex pairs are not connected." },
  { id: "q11", subject: "Database Management Systems", topic: "Normalization", difficulty: "Intermediate", type: "mcq", prompt: "A table in 1NF where every non-key attribute depends on the whole key is in…", options: ["1NF only", "2NF", "BCNF", "4NF"], answer: 1, modelAnswer: "2NF", explanation: "2NF removes partial dependencies on a composite primary key." },
  { id: "q12", subject: "Database Management Systems", topic: "Transactions", difficulty: "Beginner", type: "mcq", prompt: "Which ACID property ensures a transaction is all-or-nothing?", options: ["Atomicity", "Consistency", "Isolation", "Durability"], answer: 0, modelAnswer: "Atomicity", explanation: "Atomicity guarantees that either every operation in the transaction applies, or none do." },
  { id: "q13", subject: "Database Management Systems", topic: "SQL joins", difficulty: "Intermediate", type: "truefalse", prompt: "A LEFT JOIN returns only rows that match in both tables.", options: ["True", "False"], answer: 1, modelAnswer: "False", explanation: "That describes an INNER JOIN. LEFT JOIN keeps every row from the left table, filling NULLs where no match exists." },
  { id: "q14", subject: "Database Management Systems", topic: "Normalization", difficulty: "Advanced", type: "long", prompt: "Describe the condition for BCNF and why it is stricter than 3NF.", answer: ["super key", "functional dependenc"], modelAnswer: "BCNF requires the left side of every non-trivial functional dependency to be a super key. 3NF allows a dependency X → A when A is a prime attribute, so BCNF removes that exception.", explanation: "Key idea: every determinant must be a super key in BCNF." },
  { id: "q15", subject: "Computer Networks", topic: "TCP vs UDP", difficulty: "Beginner", type: "mcq", prompt: "Which protocol is connectionless?", options: ["TCP", "UDP", "HTTP", "FTP"], answer: 1, modelAnswer: "UDP", explanation: "UDP sends datagrams without establishing a connection or guaranteeing delivery." },
  { id: "q16", subject: "Computer Networks", topic: "Handshake", difficulty: "Intermediate", type: "short", prompt: "Name the three segments of the TCP three-way handshake in order.", answer: ["syn", "ack"], modelAnswer: "SYN, SYN-ACK, ACK.", explanation: "The client sends SYN, the server replies SYN-ACK, and the client confirms with ACK." },
  { id: "q17", subject: "Computer Networks", topic: "Congestion control", difficulty: "Advanced", type: "truefalse", prompt: "During slow start, the congestion window grows linearly.", options: ["True", "False"], answer: 1, modelAnswer: "False", explanation: "Slow start grows the window exponentially (doubling each RTT) until the threshold; congestion avoidance then grows it linearly." },
  { id: "q18", subject: "Artificial Intelligence", topic: "Search algorithms", difficulty: "Intermediate", type: "mcq", prompt: "A* search orders nodes by…", options: ["g(n) only", "h(n) only", "g(n) + h(n)", "Depth"], answer: 2, modelAnswer: "g(n) + h(n)", explanation: "A* combines path cost so far g(n) with the heuristic estimate h(n) to the goal." },
  { id: "q19", subject: "Artificial Intelligence", topic: "Neural networks", difficulty: "Beginner", type: "truefalse", prompt: "An activation function introduces non-linearity into a neural network.", options: ["True", "False"], answer: 0, modelAnswer: "True", explanation: "Without non-linear activations, stacked layers collapse into a single linear transformation." },
  { id: "q20", subject: "Artificial Intelligence", topic: "Search algorithms", difficulty: "Advanced", type: "short", prompt: "What property must a heuristic have for A* to be optimal on trees?", answer: ["admissible"], modelAnswer: "It must be admissible — never overestimate the true cost to the goal.", explanation: "An admissible heuristic guarantees A* finds an optimal path." },
];
