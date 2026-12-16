import { Outlet } from "react-router-dom";

import { AppShell } from "@/components/layout/AppShell";

// Pathless layout: every learner page shares the sidebar, topbar, agent panel and Ask Know Flow sheet.
export function LearnerLayout() {
  return (
    <AppShell>
      <Outlet />
    </AppShell>
  );
}
