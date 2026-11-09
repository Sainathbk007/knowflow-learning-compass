import type { ReactNode } from "react";

import { AgentActivityPanel } from "@/components/agent/Agent";
import { AppSidebar } from "@/components/layout/AppSidebar";
import { AskKnowFlowSheet } from "@/components/layout/AskKnowFlowSheet";
import { Topbar } from "@/components/layout/Topbar";
import { SidebarProvider } from "@/components/ui/sidebar";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <AppSidebar />
        <div className="flex min-w-0 flex-1 flex-col">
          <Topbar />
          <main className="mx-auto w-full max-w-[1400px] flex-1 px-4 pb-24 pt-6 sm:px-6 lg:px-8">{children}</main>
        </div>
      </div>
      <AgentActivityPanel />
      <AskKnowFlowSheet />
    </SidebarProvider>
  );
}
