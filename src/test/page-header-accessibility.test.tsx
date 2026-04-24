import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { I18nProvider } from "@/i18n/I18nProvider";
import { PageHeader } from "@/components/PageHeader";

describe("PageHeader accessibility", () => {
  it("renders skip link and marks active locale button", () => {
    render(
      <MemoryRouter initialEntries={["/en"]}>
        <Routes>
          <Route
            path="/:locale"
            element={
              <I18nProvider>
                <PageHeader />
              </I18nProvider>
            }
          />
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByRole("link", { name: /skip to content/i })).toBeInTheDocument();

    const englishButton = screen.getByRole("button", { name: /EN/i });
    expect(englishButton).toHaveAttribute("aria-pressed", "true");
  });
});
