# Final-Year Engineering Project — Stage 1 Report

## **KNOW FLOW AI: Agentic Personalized Learning Platform**

---

| Field | Details |
| :--- | :--- |
| **Project Title** | **Know Flow AI — Agentic Personalized Learning Platform** |
| **Project Type** | Final-Year Engineering Project (Stage 1) |
| **Domain** | Educational Technology (EdTech) / Agentic AI / Adaptive Learning |
| **Sponsoring Organization** | TechWave Ventures Private Limited *(Contact: 8446270963)* |
| **Sponsorship Date** | 23 September 2026 |
| **Project Team** | 1. Sainath Kalyanakr *(Roll No.: 4201051)*<br>2. Sameer Khandare *(Roll No.: 4201060)*<br>3. Jay Kolate *(Roll No.: 4201046)*<br>4. Arnav Dhage *(Roll No.: 4201022)* |
| **Team Contact** | 7028283007 |
| **Academic Guide** | [Guide Name — To be filled] |
| **Department & Institution** | [Department & College Name — To be filled] |
| **Academic Year** | 2026–2027 |

> **Editorial Note on Provided Documents:**
> 1. The attached Sponsorship Confirmation Letter from **TechWave Ventures Private Limited** (dated 23 September 2026) references **"KnowFlow"** in its Subject line, while its title/particulars table and Page 2 confirmation paragraph still contain leftover **"SkillBridge"** template text and mismatched team names/roll numbers. Before final submission, request a clean re-issued letter listing **Know Flow AI** and the confirmed team (**Sainath Kalyanakr, Sameer Khandare, Jay Kolate, and Arnav Dhage**) with verified roll numbers.
> 2. Two ChatGPT project thread URLs supplied with the request could not be accessed automatically because Chrome DevTools remote debugging was unavailable; this Stage 1 report is authored strictly from the verified Know Flow AI codebase and the sponsorship confirmation details.

---

## Abstract

Learners frequently struggle with fragmented study workflows—reading lecture slides in one tool, searching explanations across disconnected websites, creating manual revision notes, taking generic quizzes, and guessing what to study next. **Know Flow AI** addresses this fragmentation through a unified, learner-facing adaptive learning platform driven by a single autonomous AI learning agent.

The platform connects the complete study lifecycle into one cohesive loop: learners upload study materials (`PDF`, `DOCX`, `PPTX`, `TXT`, and `Images`), inspect agent-extracted topics and summaries, interact with a source-cited AI Tutor, generate multi-format study resources in a Content Studio, take customizable Practice & Assessments, visualize topic-wise competency and knowledge gaps, and follow an adaptive Learning Plan that automatically prioritizes weak areas after assessments.

In **Stage 1**, the team designed the system architecture, information architecture, UI/UX design system, data models, and service contracts, and delivered a fully interactive, responsive frontend prototype built with **React 19, TypeScript, Tailwind CSS v4, React Router, Recharts, and Vite**. All AI workflows are isolated behind a typed service layer (`src/services/agent.ts`) backed by realistic mock knowledge bases and deterministic scoring logic so that Stage 2 can integrate live RAG (Retrieval-Augmented Generation) and backend persistence without modifying page components.

---

## Table of Contents

1. [Introduction](#1-introduction)
2. [Problem Statement & Motivation](#2-problem-statement--motivation)
3. [Objectives & Scope](#3-objectives--scope)
4. [Background & Literature Survey](#4-background--literature-survey)
5. [Software & Hardware Requirements Specification (SRS)](#5-software--hardware-requirements-specification-srs)
6. [System Architecture & Design](#6-system-architecture--design)
7. [Module-Wise Design & Stage 1 Implementation](#7-module-wise-design--stage-1-implementation)
8. [Verification & Testing (Stage 1)](#8-verification--testing-stage-1)
9. [Project Management & Stage 2 Roadmap](#9-project-management--stage-2-roadmap)
10. [Conclusion](#10-conclusion)
11. [References](#11-references)

---

## 1. Introduction

Modern higher-education and technical learners rely on diverse digital resources—lecture PDFs, slide decks, Word documents, plain-text notes, and whiteboard photographs. While general-purpose chatbots can answer isolated questions, they rarely maintain a structured model of a learner's curriculum, uploaded materials, assessment performance, and daily study schedule.

**Know Flow AI** is conceived as an **agentic personalized learning companion** built around a unified learner workspace. Instead of exposing disconnected tools, Know Flow AI presents a single intelligent agent that remains visible across the entire application—analyzing newly uploaded materials, answering questions with page-level citations, transforming documents into flashcards or revision guides, generating targeted quizzes, diagnosing knowledge gaps, and updating the learner's weekly study plan.

---

## 2. Problem Statement & Motivation

### 2.1 Problem Statement
Students preparing for university examinations and technical interviews face four recurring challenges:
1. **Tool Fragmentation:** Document viewers, note generators, Q&A assistants, quiz apps, and study planners operate in silos with no shared context.
2. **Lack of Grounding & Traceability:** Generic AI answers are often ungrounded in the student's actual course material and lack exact page or slide citations.
3. **Static Study Plans:** Traditional to-do lists do not adapt when a student performs poorly on a specific concept (for example, recursion base cases or database normalization to BCNF).
4. **Opaque Knowledge Gaps:** Learners lack clear, granular visibility into which cognitive skills (recall, understanding, application, analysis, problem solving) and sub-topics need immediate attention.

### 2.2 Motivation
By unifying document management, source-grounded tutoring, multi-format content generation, competency analytics, and adaptive planning behind one consistent agentic experience, Know Flow AI empowers learners to close the feedback loop between **studying → testing → diagnosing gaps → re-planning**.

---

## 3. Objectives & Scope

### 3.1 Primary Objectives
- Build a responsive, accessible **unified learner platform** (with no separate admin/teacher/institutional dashboards) prioritizing clarity, trust, and low cognitive load.
- Implement an **end-to-end learner journey**:
  `Upload Materials → Analyze & Preview → AI Tutor (Cited) → Content Studio → Practice & Assessments → Competency Analytics → Adaptive Learning Plan`.
- Surface **transparent agentic feedback** across the UI via live step-by-step progress indicators (`AgentStatusChip`, `AgentActivityPanel`, `AgentWorkingCard`, and `AgentInsightCard`).
- Architect a clean separation between UI state (`src/lib/store.tsx`) and AI service contracts (`src/services/agent.ts`) to support seamless backend/LLM integration in Stage 2.

### 3.2 Stage 1 Scope (Completed)
- Complete frontend application converted to **React 19, TypeScript, Tailwind CSS v4, React Router v7, and Vite 8**.
- All 13 application routes (Authentication, Onboarding, 8 core learner modules, Document Detail view, and 404/Error boundaries).
- Interactive client-side workflows with `localStorage` persistence (`knowflow-state-v1`), mock AI latency/step pipelines, deterministic quiz evaluation, Recharts analytics, and dark/light/system theme support.
- Automated unit and routing tests via Vitest + React Testing Library.

### 3.3 Out of Scope for Stage 1 (Deferred to Stage 2)
- Server-side user authentication, cloud file storage, and multi-device database synchronization.
- Live document parsing/OCR and vector-database RAG indexing.
- Live LLM inference and semantic grading for open-ended responses.

---

## 4. Background & Literature Survey

| Category | Existing Approach | Limitations Observed | How Know Flow AI Addresses It |
| :--- | :--- | :--- | :--- |
| **LMS Platforms** (Moodle, Google Classroom) | Course distribution and static assignments | No adaptive tutor, no automatic note synthesis, no dynamic re-planning | Combines material library, AI tutor, studio, and adaptive planner in one workspace |
| **Generic AI Chatbots** (ChatGPT, etc.) | Open-ended conversational Q&A | Weak connection to learner mastery history and weekly schedules; fragmented chat threads | Binds tutoring to uploaded study materials with page citations and connects directly to quizzes & plan |
| **Flashcard / Quiz Apps** (Quizlet, Anki) | Isolated memorization or question banks | Manual card creation; no automated gap-driven task insertion into a broader study roadmap | Content Studio generates study formats from source docs; Practice auto-adds review tasks for weak topics (< 60%) |
| **Analytics Dashboards** | Course-level grades | Rarely map subject × cognitive skill gaps or pre-test vs. post-test progression | Dedicated Competencies view with Radar, Line, Bar charts, and Subject × Skill knowledge-gap heatmap |

---

## 5. Software & Hardware Requirements Specification (SRS)

### 5.1 Functional Requirements
1. **Authentication & Onboarding:** Demo sign-in (`/login`), account registration (`/register`) with validation, and a 3-step onboarding wizard (`/onboarding`: subject selection & goals, difficulty & preferred language, daily study target slider).
2. **Dashboard (`/dashboard`):** Time-aware personalized greeting, onboarding reminder banner, prominent agent recommendation card, 4 KPI stat cards, weekly learning activity bar chart, Continue Learning card, topic-wise mastery list, interactive task checklist, recent materials, and agent recommendations.
3. **My Materials (`/materials` & `/materials/:docId`):** Drag-and-drop + file picker supporting `.pdf`, `.docx`, `.pptx`, `.txt`, `.png`, `.jpg`, `.jpeg`, `.webp` (up to 50 MB), search and type/status filters, Grid/Table view toggle, lifecycle states (`Uploaded → Processing → Ready / Failed`), retry on failure, preview modal, full detail page with paginated excerpts, extracted topics, and delete confirmation.
4. **AI Tutor (`/tutor` & Global `AskKnowFlowSheet`):** Conversational interface with conversation history sidebar, document scope selector (`All ready materials` or specific document), suggested prompts, rich-text formatting (bold, inline code, fenced code blocks, lists), source citations panel (document name, page, quoted snippet), follow-up suggestions, and one-click quick actions (*Explain simply*, *Give examples*, *Practice questions*).
5. **Content Studio (`/studio`):** Generates 9 study formats (*Summary, Detailed notes, Revision notes, Flashcards, FAQs, Concept explanations, Question bank, Presentation outline, Reports*) with controls for source document, topic, language, tone, target audience, length, and difficulty, plus editable preview, clipboard copy, regenerate, and `.md`/`.txt` export.
6. **Practice & Assessments (`/practice`):** Quiz generator (subject, difficulty, 1–10 questions, 4 question types: MCQ, True/False, Short Answer, Long Answer), interactive quiz runner with question palette & unanswered-submit confirmation, automated scoring, topic-wise performance chart, answer-by-answer explanations, and automated learning-plan updates for weak topics (`< 60%`).
7. **My Competencies (`/competencies`):** Overall competency ring, Recharts RadarChart subject profile, Strong/Developing/Weak topic grouping, Subject × Skill knowledge-gap heatmap, Assessment performance trend LineChart, Pre-test vs. Post-test BarChart, and recent improvement timeline.
8. **Learning Plan (`/plan`):** Adaptive Week 1 / Week 2 roadmap organized by day (`Mon`–`Sun`), priority badges (`High`, `Medium`, `Low`), task kinds (`Read`, `Practice`, `Review`, `Tutor`), completion checkboxes updating overall progress bar, deep links into materials/tutor/practice, and *Re-plan with agent* trigger.
9. **Profile & Settings (`/settings`):** Edit learner profile, learning goals, preferred language, difficulty, daily study target (minutes), notification preferences, light/dark/system theme switcher, and sample data reset.

### 5.2 Non-Functional Requirements
- **Usability & Accessibility:** Semantic landmarks, ARIA labels/roles (`combobox`, `listbox`, `radiogroup`, `tablist`, `aria-live`), keyboard navigation across global search and quiz runner, responsive desktop/tablet/mobile shell with collapsible sidebar and slide-over sheets.
- **Reliability & State Safety:** Client-side React `ErrorBoundary`, `localStorage` persistence with safe JSON parse fallback, serialized async agent run queue (`runQueue`) preventing overlapping race conditions.
- **Transparency:** Explicit `DemoNotice` and `SampleBadge` UI indicators distinguishing simulated/sample outputs from live AI responses.

### 5.3 Software Stack (Verified from `package.json`)

| Layer | Technology / Library | Version | Purpose |
| :--- | :--- | :--- | :--- |
| **UI Framework** | React & React DOM | `^19.2.0` | Component-based UI rendering |
| **Language** | TypeScript | `^5.8.3` | Strict static typing (`strict: true`, `noUncheckedIndexedAccess`) |
| **Build Tool** | Vite | `^8.4.4` | Fast development server and production bundling |
| **Styling** | Tailwind CSS & `@tailwindcss/vite` | `^4.2.1` | Utility-first styling, `oklch` design tokens, dark mode |
| **Routing** | `react-router-dom` | `^7.18.7` | Client-side SPA routing, nested layouts, query params |
| **UI Primitives** | Radix UI + shadcn/ui + `tw-animate-css` | Latest | Accessible dialogs, sheets, popovers, selects, sliders, tabs |
| **Icons** | `lucide-react` | `^0.575.0` | Consistent vector iconography |
| **Charts** | `recharts` | `^2.15.4` | Bar, Line, and Radar analytics visualizations |
| **Forms & Validation** | `react-hook-form` & `zod` | `^7.71.2` / `^4.6.7` | Structured form handling and schema validation |
| **Notifications** | `sonner` | `^2.0.7` | Non-blocking toast feedback |
| **Testing & Quality** | Vitest (`^4.1.10`), Testing Library, ESLint | Latest | Unit/routing tests, static analysis, code formatting |

### 5.4 Hardware Requirements (Development & Client Execution)
- **Processor:** Dual-core 64-bit CPU or higher (Intel i3 / AMD Ryzen 3 or equivalent).
- **RAM:** Minimum 4 GB (8 GB recommended for Vite build and IDE tooling).
- **Storage:** 500 MB free disk space for source code and `node_modules`.
- **Client Browser:** Modern evergreen browser (Chrome, Edge, Firefox, or Safari) with JavaScript and `localStorage` enabled.

---

## 6. System Architecture & Design

### 6.1 High-Level Application Architecture

Know Flow AI uses a clean **layered SPA architecture**:
1. **Presentation Layer (`src/pages/`, `src/layouts/`, `src/components/`):** Responsive pages and reusable UI primitives rendered inside `LearnerLayout` (`AppShell`).
2. **Hook & Domain Orchestration Layer (`src/hooks/`):** `useMaterialUpload`, `useTutorChat`, and `useIsMobile` bridge UI components with global state and agent runs.
3. **State Management Layer (`src/lib/store.tsx`):** React Context (`StoreProvider`) managing `profile`, `materials`, `tasks`, `notifications`, `quizHistory`, `planUpdatedAt`, `agentRuns`, and UI drawers (`agentPanelOpen`, `askOpen`), persisted to `localStorage`.
4. **Service Abstraction Layer (`src/services/agent.ts`):** Pure TypeScript contracts (`askTutor`, `generateContent`, `analyzeMaterial`, `generateQuiz`, `evaluateQuiz`) decoupling UI pages from mock/live AI providers.

```mermaid
flowchart TB
    User["Learner (Browser)"] --> Router["React Router (BrowserRouter / AppRoutes)"]
    Router --> Auth["Auth & Onboarding Pages<br/>(/login, /register, /onboarding)"]
    Router --> Layout["LearnerLayout (AppShell)<br/>Sidebar + Topbar + AgentActivityPanel + AskKnowFlowSheet"]
    Layout --> Pages["Learner Pages<br/>(Dashboard, Materials, Tutor, Studio, Practice, Competencies, Plan, Settings)"]

    Pages --> Hooks["Domain Hooks<br/>(useMaterialUpload, useTutorChat)"]
    Pages --> Store["StoreProvider (src/lib/store.tsx)<br/>State + Serialized Agent Queue + Theme"]
    Hooks --> Store
    Hooks --> AgentSvc["Agent Service Layer (src/services/agent.ts)<br/>Stage 1: Mock Implementations | Stage 2: Live RAG & LLM APIs"]
    Pages --> AgentSvc

    Store <--> LS[("localStorage<br/>knowflow-state-v1")]
    AgentSvc --> MockDB[("Sample KB, Question Bank & Analytics<br/>(src/data/mock.ts)")]
```

### 6.2 Adaptive Learning Feedback Loop (Data Flow)

The core intelligence of Know Flow AI lies in how **Practice & Assessments** directly informs the **Learning Plan** and **Notifications**:

```mermaid
sequenceDiagram
    actor Learner
    participant UI as PracticePage / QuizRunner
    participant Agent as agent.ts (generateQuiz / evaluateQuiz)
    participant Store as StoreProvider (runAgent / addTasks)
    participant Plan as PlanPage & NotificationsPanel

    Learner->>UI: Configure subject, difficulty, count, types
    UI->>Store: runAgent("Creating your assessment", ...)
    UI->>Agent: generateQuiz(cfg)
    Agent-->>UI: QuizQuestion[]
    Learner->>UI: Answer questions & submit
    UI->>Agent: evaluateQuiz(questions, answers, meta)
    Agent-->>UI: QuizResult (score, details, byTopic)
    UI->>Store: addQuizResult(result)
    UI->>Store: runAgent("Updating your learning path", ...)
    alt Any topic score < 60%
        Store->>Store: addTasks(High-priority Review tasks) + markPlanUpdated()
    end
    Store->>Plan: notify("Quiz evaluated") + update PlanPage task list
```

### 6.3 Directory Structure

```text
knowflow-learning-compass/
├── index.html                        # SPA entry HTML with Manrope font & SEO meta
├── package.json                      # Scripts & dependencies (React 19, TS, Tailwind v4, Router)
├── vite.config.ts                    # Vite + React + Tailwind CSS v4 configuration
├── vitest.config.ts                  # Vitest jsdom test runner configuration
├── docs/
│   └── KnowFlow_AI_Stage1_Report.md  # Stage 1 Project Report
├── public/                           # Static assets (favicon.ico, robots.txt)
└── src/
    ├── main.tsx                      # React root mount
    ├── App.tsx                       # BrowserRouter, route table, ErrorBoundary, providers
    ├── styles.css                    # Tailwind v4 @theme tokens (oklch palette & utilities)
    ├── layouts/
    │   └── LearnerLayout.tsx         # Shared learner shell wrapper (<AppShell><Outlet /></AppShell>)
    ├── pages/                        # All 13 application page components
    ├── components/
    │   ├── agent/Agent.tsx           # AgentAvatar, AgentStatusChip, AgentActivityPanel, Insight/Working cards
    │   ├── brand/Logo.tsx            # Know Flow AI brand mark
    │   ├── common/                   # ErrorBoundary, RichText, StatCard, SectionCard, MasteryBar, badges
    │   ├── layout/                   # AppShell, AppSidebar, Topbar (global search), NotificationsPanel, AskKnowFlowSheet
    │   ├── materials/                # MaterialPreviewDialog
    │   ├── practice/                 # QuizSetup, QuizRunner, QuizResults
    │   ├── tutor/                    # ChatThread
    │   └── ui/                       # Reusable shadcn/ui + Radix primitives
    ├── hooks/                        # use-material-upload.ts, use-tutor-chat.ts, use-mobile.tsx
    ├── services/agent.ts             # Agent service contracts & Stage 1 mock implementations
    ├── data/mock.ts                  # Sample materials, tasks, analytics, conversations, question bank
    ├── lib/                          # store.tsx, types.ts, format.ts, seo.ts, utils.ts
    └── test/                         # setup.ts, app-routing.test.tsx, quiz-scoring.test.ts
```

### 6.4 Route Map

| Route Path | Component | Layout | Purpose |
| :--- | :--- | :--- | :--- |
| `/` | `Navigate` | — | Redirects cleanly to `/dashboard` |
| `/login` | `LoginPage` | `AuthLayout` | Demo sign-in screen |
| `/register` | `RegisterPage` | `AuthLayout` | Learner account registration |
| `/onboarding` | `OnboardingPage` | Standalone | 3-step initial personalization wizard |
| `/dashboard` | `DashboardPage` | `LearnerLayout` | Overview KPIs, activity chart, tasks, agent insights |
| `/materials` | `MaterialsPage` | `LearnerLayout` | Upload dropzone, search/filter, grid/table library |
| `/materials/:docId` | `MaterialDetailPage` | `LearnerLayout` | Paginated excerpt viewer, summary, topic deep-links |
| `/tutor` | `TutorPage` | `LearnerLayout` | Conversational tutor, history, document scope, citations |
| `/studio` | `StudioPage` | `LearnerLayout` | 9-format AI content generator & `.md`/`.txt` exporter |
| `/practice` | `PracticePage` | `LearnerLayout` | Quiz setup, runner, evaluation, & results analytics |
| `/competencies` | `CompetenciesPage` | `LearnerLayout` | Mastery breakdown, heatmap, trend & pre/post charts |
| `/plan` | `PlanPage` | `LearnerLayout` | Weekly adaptive roadmap & task completion |
| `/settings` | `SettingsPage` | `LearnerLayout` | Profile, preferences, notifications, theme, demo reset |
| `*` | `NotFoundPage` | — | 404 fallback page |

---

## 7. Module-Wise Design & Stage 1 Implementation

1. **Design System & Visual Identity (`src/styles.css`):**
   - Uses `oklch` color variables for perceptual uniformity across light and dark modes (`--primary` deep violet/indigo, `--secondary` soft blue, `--background` off-white canvas, white card surfaces, and semantic `--success`, `--warning`, `--info`, `--destructive` tokens).
   - Uses **Manrope** typography with custom utilities (`card-surface`, `interactive-lift`, `agent-pulse`, `typing-dot`).
2. **Global Navigation & Agent Shell (`AppShell`, `AppSidebar`, `Topbar`):**
   - Persistent collapsible sidebar highlighting active routes and showing a live Week 1 pending task badge.
   - Sticky topbar with keyboard-navigable global search (`GlobalSearch`) across pages, materials, and topics; live `AgentStatusChip`; persistent **Ask Know Flow** slide-over sheet (`AskKnowFlowSheet`); `NotificationsPanel` with unread counter; and account menu.
   - Floating `AgentActivityPanel` showing the current active task, step-by-step status (`done` / `active` / `pending`), and completed run history.
3. **Materials Ingestion Pipeline (`useMaterialUpload`):**
   - Validates file extension and 50 MB size limit, creates a `Material` record in state (`Uploaded`), transitions to `Processing`, triggers visible agent steps (*Reading file → Extracting text and structure → Identifying key topics → Writing a summary*), and moves to `Ready` with notification toast.
4. **AI Tutor & Citation Grounding (`TutorPage`, `useTutorChat`, `ChatThread`):**
   - Matches queries against a structured knowledge base covering Python (functions, LEGB scope, recursion), Data Structures (BST, traversals, BFS/DFS), DBMS (1NF–BCNF, ACID, SQL joins), and Computer Networks (TCP vs UDP, three-way handshake).
   - Filters citations to the user's `Ready` materials (or the selected single document) and renders inline citation chips plus a dedicated right-hand **Sources** panel.
5. **Assessment Scoring & Gap Detection (`agent.ts`):**
   - `pickQuestions` prioritizes matching difficulty within the selected subject and falls back gracefully within the subject pool.
   - `isAnswerCorrect` evaluates option indices for `mcq`/`truefalse` and keyword coverage for `short`/`long` answers.
   - `evaluateQuiz` computes total percentage score and per-topic accuracy (`byTopic`), triggering automatic High-priority review task creation in `StoreProvider` for any topic below 60%.

---

## 8. Verification & Testing (Stage 1)

All automated checks were executed against the converted React + TypeScript + Tailwind CSS codebase:

| Check | Command | Outcome | Notes |
| :--- | :--- | :--- | :--- |
| **TypeScript Check** | `npm run typecheck` (`tsc --noEmit`) | **Passed (0 errors)** | Strict compiler checks enabled |
| **Unit & Routing Tests** | `npm test` (`vitest run`) | **Passed (2 files, 4 tests)** | `src/test/quiz-scoring.test.ts` (1 test) + `src/test/app-routing.test.tsx` (3 tests covering `/` → `/dashboard` redirect, `/materials/:docId`, and 404 fallback) |
| **Production Build** | `npm run build` (`vite build`) | **Passed** | Built 2,549 modules into `dist/index.html`, `dist/assets/index-*.css` (91.54 kB), and `dist/assets/index-*.js` (1,110.74 kB) |
| **Static Lint** | `npx eslint . --rule "prettier/prettier: off"` | **0 errors** (9 pre-existing warnings) | `npm run lint` reports CRLF line-ending (`prettier/prettier`) differences on Windows checkout; code-quality rules pass with 0 errors |

---

## 9. Project Management & Stage 2 Roadmap

### 9.1 Stage 1 Milestones (Completed)
- Problem definition, EdTech UX research, and information architecture design.
- Design system specification (`oklch` palette, typography, reusable UI component library).
- Implementation of all 8 core learner modules, onboarding, authentication screens, and shared agent activity architecture.
- Migration to a clean Vite + React + TypeScript + Tailwind CSS + React Router SPA codebase with automated tests and passing production build.

### 9.2 Stage 2 Execution Plan (Upcoming)

| Phase | Planned Deliverables |
| :--- | :--- |
| **Phase 1: Backend & Auth** | REST/RPC backend service, JWT/session authentication, PostgreSQL database schema for learners, materials, conversations, quiz attempts, and tasks. |
| **Phase 2: Document Ingestion & RAG** | Server-side text extraction (PDF, DOCX, PPTX) and OCR for images, chunking pipeline, vector embeddings, and semantic retrieval with real page numbers. |
| **Phase 3: Live AI Agent Integration** | Replace mock bodies in `src/services/agent.ts` with live LLM endpoints for grounded tutoring, Content Studio generation, adaptive quiz synthesis, and rubric-based grading of short/long answers. |
| **Phase 4: Live Telemetry & Deployment** | Compute competency scores, heatmaps, and trends dynamically from persisted quiz & study telemetry; end-to-end integration tests and cloud deployment. |

---

## 10. Conclusion

In **Stage 1**, **Know Flow AI** has been successfully architected and implemented as a polished, responsive, type-safe frontend platform using **React, TypeScript, Tailwind CSS, React Router, and Recharts**. The codebase delivers the complete end-to-end learner workflow—from document upload and source-cited AI tutoring to multi-format content generation, adaptive assessments, competency visualization, and automated learning-plan updates—while cleanly isolating mock AI services behind `src/services/agent.ts`. This foundation positions the team to integrate real document ingestion, vector retrieval, and live LLM inference seamlessly in **Stage 2**.

---

## 11. References

1. React Documentation — *React 19*, https://react.dev
2. TypeScript Documentation — *TypeScript Handbook*, https://www.typescriptlang.org/docs/
3. Tailwind CSS Documentation — *Tailwind CSS v4*, https://tailwindcss.com/docs
4. React Router Documentation — *React Router v7*, https://reactrouter.com
5. Recharts Documentation — *Composable Charting Library for React*, https://recharts.org
6. Radix UI Primitives & shadcn/ui — https://www.radix-ui.com and https://ui.shadcn.com
7. Vite & Vitest Documentation — https://vite.dev and https://vitest.dev
8. Bloom, B. S. — *Taxonomy of Educational Objectives* (Cognitive skill dimensions referenced in competency modeling).
