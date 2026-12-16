import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";

import { AppRoutes } from "@/App";
import { TooltipProvider } from "@/components/ui/tooltip";
import { StoreProvider } from "@/lib/store";

function renderAt(initialEntry: string) {
  return render(
    <StoreProvider>
      <TooltipProvider>
        <MemoryRouter initialEntries={[initialEntry]}>
          <AppRoutes />
        </MemoryRouter>
      </TooltipProvider>
    </StoreProvider>,
  );
}

describe("App routing", () => {
  it("redirects / to /dashboard instead of falling back to not found", () => {
    renderAt("/");

    expect(screen.queryByRole("heading", { name: "Page not found" })).not.toBeInTheDocument();
    expect(screen.getByText("Overall competency")).toBeInTheDocument();
  });

  it("renders the not found page for unknown routes", () => {
    renderAt("/does-not-exist");

    expect(screen.getByRole("heading", { name: "Page not found" })).toBeInTheDocument();
  });

  it("renders material detail routes for valid docId", () => {
    renderAt("/materials/m-python-fundamentals");

    expect(screen.getByRole("heading", { name: /Python Fundamentals/i })).toBeInTheDocument();
  });
});
