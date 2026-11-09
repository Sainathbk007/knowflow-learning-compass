export type FileKind = "PDF" | "DOCX" | "PPTX" | "TXT" | "Image";
export type MaterialStatus = "Uploaded" | "Processing" | "Ready" | "Failed";

export interface Material {
  id: string;
  name: string;
  type: FileKind;
  sizeKb: number;
  uploadedAt: string; // ISO
  status: MaterialStatus;
  subject: string;
  pages: number;
  topics: string[];
  summary: string;
  /** Sample page excerpts shown in the preview. */
  excerpts: string[];
}

export type Priority = "High" | "Medium" | "Low";
export type TaskKind = "Read" | "Practice" | "Review" | "Tutor";
export type Weekday = "Mon" | "Tue" | "Wed" | "Thu" | "Fri" | "Sat" | "Sun";

export interface LearningTask {
  id: string;
  title: string;
  topic: string;
  week: number;
  day: Weekday;
  durationMin: number;
  priority: Priority;
  kind: TaskKind;
  materialId?: string;
  done: boolean;
  addedByAgent?: boolean;
}

export type NotificationKind = "agent" | "assessment" | "plan" | "material" | "reminder";

export interface AppNotification {
  id: string;
  title: string;
  body: string;
  createdAt: string;
  read: boolean;
  kind: NotificationKind;
  link?: "/dashboard" | "/materials" | "/tutor" | "/studio" | "/practice" | "/competencies" | "/plan" | "/settings";
}

export type ThemePref = "light" | "dark" | "system";
export type Difficulty = "Beginner" | "Intermediate" | "Advanced";

export interface Profile {
  name: string;
  email: string;
  goals: string;
  subjects: string[];
  language: string;
  difficulty: Difficulty;
  dailyTargetMin: number;
  theme: ThemePref;
  notifications: {
    email: boolean;
    push: boolean;
    weeklyReport: boolean;
    reminders: boolean;
  };
  onboarded: boolean;
}

export type StepStatus = "done" | "active" | "pending";

export interface AgentRun {
  id: string;
  task: string;
  action: string;
  status: "running" | "done";
  steps: { label: string; status: StepStatus }[];
  startedAt: string;
}

export type QuestionType = "mcq" | "truefalse" | "short" | "long";

export interface QuizQuestion {
  id: string;
  subject: string;
  topic: string;
  difficulty: Difficulty;
  type: QuestionType;
  prompt: string;
  options?: string[];
  /** Index into options for mcq/truefalse; keywords for short/long. */
  answer: number | string[];
  modelAnswer: string;
  explanation: string;
}

export type QuizAnswer = number | string | undefined;

export interface QuestionResult {
  question: QuizQuestion;
  given: QuizAnswer;
  correct: boolean;
}

export interface QuizResult {
  id: string;
  subject: string;
  difficulty: Difficulty;
  takenAt: string;
  score: number; // percent 0-100
  correctCount: number;
  total: number;
  details: QuestionResult[];
  byTopic: { topic: string; correct: number; total: number }[];
}

export interface Citation {
  materialId: string;
  document: string;
  page: number;
  snippet: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "agent";
  content: string;
  citations?: Citation[];
  followUps?: string[];
}

export interface Conversation {
  id: string;
  title: string;
  updatedAt: string;
  messages: ChatMessage[];
}
