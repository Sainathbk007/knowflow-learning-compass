import { Outlet, createFileRoute } from "@tanstack/react-router";

import { AppShell } from "@/components/layout/AppShell";

// Pathless layout: every learner page shares the sidebar, topbar, agent panel and Ask Know Flow sheet.
export const Route = createFileRoute("/_learner")({
  component: LearnerLayout,
});

function LearnerLayout() {
  return (
    <AppShell>
      <Outlet />
    </AppShell>
  );
}
