import { useEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";

import { ErrorBoundary } from "@/components/common/ErrorBoundary";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { LearnerLayout } from "@/layouts/LearnerLayout";
import { StoreProvider } from "@/lib/store";
import { CompetenciesPage } from "@/pages/CompetenciesPage";
import { DashboardPage } from "@/pages/DashboardPage";
import { LoginPage } from "@/pages/LoginPage";
import { MaterialDetailPage } from "@/pages/MaterialDetailPage";
import { MaterialsPage } from "@/pages/MaterialsPage";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { OnboardingPage } from "@/pages/OnboardingPage";
import { PlanPage } from "@/pages/PlanPage";
import { PracticePage } from "@/pages/PracticePage";
import { RegisterPage } from "@/pages/RegisterPage";
import { SettingsPage } from "@/pages/SettingsPage";
import { StudioPage } from "@/pages/StudioPage";
import { TutorPage } from "@/pages/TutorPage";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/onboarding" element={<OnboardingPage />} />
        <Route element={<LearnerLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/materials" element={<MaterialsPage />} />
          <Route path="/materials/:docId" element={<MaterialDetailPage />} />
          <Route path="/tutor" element={<TutorPage />} />
          <Route path="/studio" element={<StudioPage />} />
          <Route path="/practice" element={<PracticePage />} />
          <Route path="/competencies" element={<CompetenciesPage />} />
          <Route path="/plan" element={<PlanPage />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
}

export function App() {
  return (
    <ErrorBoundary>
      <StoreProvider>
        <TooltipProvider delayDuration={200}>
          <BrowserRouter>
            <AppRoutes />
            <Toaster position="top-center" />
          </BrowserRouter>
        </TooltipProvider>
      </StoreProvider>
    </ErrorBoundary>
  );
}
