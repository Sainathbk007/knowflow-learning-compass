# Knowflow Learning Compass

# Project: Know Flow AI – Agentic Personalized Learning Platform

Act as a senior UI/UX designer and frontend engineer. Build a complete, modern, responsive frontend for **Know Flow AI**, an AI-powered adaptive learning and competency development platform.

## 1. Product vision

Know Flow AI is a learner-facing platform powered by one autonomous AI learning agent. The agent helps learners understand their study materials, generate educational content, practice through assessments, identify knowledge gaps, and receive personalized learning plans.

The platform must have one unified learner dashboard. Do not create separate admin, trainer, teacher, or institutional dashboards.

The frontend should communicate intelligence, personalization, simplicity, and trust.

## 2. Technology stack

Use:
- React with TypeScript
- Tailwind CSS
- React Router for navigation
- Lucide React for icons
- Recharts for charts and analytics
- Reusable component architecture
- Responsive layouts for desktop, tablet, and mobile

Use clean, maintainable code and organize the application into pages, components, layouts, hooks, and mock data.

## 3. Visual design direction

Create a premium, modern EdTech SaaS interface.

Design requirements:
- Primary color: deep violet / indigo.
- Secondary color: soft blue.
- Background: off-white or very light grey.
- Cards: white with subtle borders and shadows.
- Typography: Inter or Manrope.
- Rounded corners and consistent spacing.
- Minimal, elegant icons.
- Clear visual hierarchy.
- Professional charts and progress indicators.
- Subtle hover effects and smooth transitions.
- Avoid excessive gradients, clutter, and oversized illustrations.

Use a persistent left sidebar, a top navigation bar, and a flexible main content area.

## 4. Application navigation

Create these navigation items:

1. Dashboard
2. My Materials
3. AI Tutor
4. Content Studio
5. Practice & Assessments
6. My Competencies
7. Learning Plan
8. Profile & Settings

The sidebar should display the Know Flow AI logo, navigation icons, active page highlighting, and a user profile section.

The topbar should include search, notifications, AI agent status, and the learner avatar.

Include a persistent "Ask Know Flow" action that allows learners to access the AI tutor from any page.

## 5. Pages and functionality

### Page 1: Dashboard

Build an overview dashboard containing:
- Personalized greeting.
- Learning progress summary.
- Overall competency score.
- Total study hours.
- Completed assessments.
- Learning streak.
- Weekly learning activity chart.
- Topic-wise progress.
- Recent learning materials.
- Pending learning tasks.
- Continue Learning card.
- AI-generated recommendations.

Include a prominent AI Agent recommendation card with a message such as "You are improving in Python fundamentals. Your next recommended focus is functions and recursion."

### Page 2: My Materials

Create a document library with:
- Drag-and-drop upload zone.
- File upload button.
- Support labels for PDF, DOCX, PPTX, TXT and images.
- Search and filter controls.
- Document cards or table view.
- File name, upload date, file type and processing status.
- Document preview action.
- Delete and open actions.
- Extracted topics and document summary preview.

Create realistic processing states such as Uploaded, Processing, and Ready.

### Page 3: AI Tutor

Create a modern conversational AI interface.

Include:
- Chat message area.
- User and AI message bubbles.
- Message input with send button.
- Suggested questions.
- Document/topic selector.
- Conversation history.
- Source citations with document name and page number.
- Follow-up question suggestions.
- Buttons for explaining simply, giving examples, and generating practice questions.

Include a visually distinct AI agent indicator and a source references panel.

### Page 4: Content Studio

Build an AI content generation workspace.

Allow the learner to select output formats:
- Summary
- Detailed notes
- Revision notes
- Flashcards
- FAQs
- Concept explanations
- Question bank
- Presentation outline
- Reports

Provide configuration controls for:
- Source document.
- Topic.
- Language.
- Tone.
- Target audience.
- Length.
- Difficulty level.

Include a Generate Content button, loading state, editable output preview, regenerate action, and export controls.

### Page 5: Practice & Assessments

Create a quiz and assessment workspace.

Include:
- Generate quiz interface.
- Topic selection.
- Difficulty selection.
- Number of questions.
- Question type selection: MCQ, true/false, short answer and long answer.
- Start quiz action.
- Interactive quiz-taking interface.
- Question navigation.
- Progress indicator.
- Submit assessment action.
- Results page with score, correct answers, incorrect answers, explanations, and topic-wise performance.

### Page 6: My Competencies

Create a visually rich competency analytics dashboard.

Include:
- Overall competency score.
- Topic-wise mastery bars.
- Strong topics.
- Developing topics.
- Weak topics.
- Knowledge-gap heatmap or equivalent visualization.
- Assessment performance trend.
- Pre-test versus post-test comparison.
- Recent improvement history.

Use Recharts for line charts, bar charts, and radar charts where appropriate.

### Page 7: Personalized Learning Plan

Create an AI-generated learning roadmap.

Include:
- Weekly learning goals.
- Daily learning tasks.
- Recommended topics.
- Priority levels.
- Estimated study duration.
- Recommended learning materials.
- Practice activities.
- Task completion checkboxes.
- Learning plan progress bar.

Clearly indicate that the AI agent updates the plan based on assessment results and competency changes.

### Page 8: Profile & Settings

Include:
- Learner profile.
- Name and email fields.
- Learning goals.
- Preferred language.
- Preferred difficulty.
- Daily study target.
- Notification settings.
- Theme preference.
- Save changes action.

## 6. Additional screens

Build:
- Login and registration pages.
- First-time learner onboarding.
- Document details and preview screen.
- Quiz result screen.
- Notifications panel.
- Empty states, loading states, error states and success feedback.

## 7. Agentic AI experience

The central identity of Know Flow AI is its autonomous learning agent.

Create a reusable Agent Activity component that can appear throughout the application.

It should visually communicate actions such as:
- Analyzing uploaded documents.
- Retrieving relevant knowledge.
- Generating learning content.
- Creating assessments.
- Evaluating quiz results.
- Identifying competency gaps.
- Updating the personalized learning plan.

Display activity states such as "Analyzing your materials", "Finding knowledge gaps", and "Updating your learning path".

Include a collapsible Agent Activity panel showing the current task, selected action, and completed steps.

Do not make the interface look like a collection of unrelated AI tools. It should feel like one intelligent assistant working across the entire learner journey.

## 8. Interaction requirements

Implement working frontend interactions:
- Sidebar navigation.
- Search and filtering.
- File selection and upload UI.
- Document cards and preview modals.
- Chat input and sample conversation.
- Content format selection.
- Generation settings.
- Quiz navigation and answer selection.
- Quiz submission and result calculation.
- Learning task completion.
- Profile settings updates.
- Notification interactions.
- Responsive mobile sidebar.

Use realistic mock data and local state to demonstrate all major workflows. Do not leave buttons visually present but non-functional.

Where a real backend or AI service is not connected, clearly structure the code with service functions and mock implementations. Do not pretend that mock AI responses are real AI-generated results.

## 9. Sample data

Populate the interface with believable sample learning data, such as:
- Python Programming
- Data Structures
- Database Management Systems
- Computer Networks
- Artificial Intelligence

Use illustrative sample scores, quiz attempts, learning hours, topic mastery values, and learning tasks. Label sample analytics appropriately.

## 10. Code quality and deliverables

Generate a complete frontend project, not just a static landing page.

Requirements:
- Every main navigation item must open its corresponding page.
- Shared sidebar and topbar components.
- Reusable cards, buttons, modals, charts and form components.
- Consistent styling across all pages.
- Responsive desktop, tablet and mobile layouts.
- Accessible labels and keyboard-friendly controls.
- Organized file structure.
- No unnecessary duplicate components.
- No broken navigation or placeholder links.

Prioritize a polished, fully navigable learner experience with a consistent visual identity.

**Final objective:** Deliver a high-quality frontend prototype of Know Flow AI that demonstrates the complete learner journey: upload materials → understand content → interact with the AI tutor → generate learning resources → take assessments → identify competency gaps → receive an adaptive learning plan.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/3fa518e1-3b5d-4185-a337-d8ed7a0f682d).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
