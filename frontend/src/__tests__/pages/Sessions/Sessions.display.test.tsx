import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import Sessions from "../../../pages/Sessions";
import { useRequireAuth } from "../../../hooks/useRequireAuth";
import api from "../../../services/api";
import { advandedSession, newbieSession } from "../../fixtures/sessions";
import { gandalf } from "../../fixtures/users";
import { Session } from "../../../types";

const sessionsList = [newbieSession, advandedSession];

vi.mock("../../../hooks/useRequireAuth", () => ({
  useRequireAuth: vi.fn(),
}));

vi.mock("../../../services/api", () => ({
  default: {
    get: vi.fn(),
  },
}));

const renderComponent = (data: Session[] | null = sessionsList) => {
  vi.mocked(useRequireAuth).mockReturnValue({
    user: gandalf,
    isAuthenticated: true,
  } as ReturnType<typeof useRequireAuth>);

  vi.mocked(api.get).mockResolvedValue({
    data,
  });

  render(
    <MemoryRouter>
      <Sessions />
    </MemoryRouter>,
  );
};

describe("Display", () => {
  it("should display the page title", async () => {
    renderComponent();

    expect(
      await screen.findByRole("heading", { name: "Yoga Sessions" }),
    ).toBeInTheDocument();
  });

  it("should display the loading message while fetching session");

  it("should display the empty state when no sessions are available", async () => {
    renderComponent([]);

    expect(
      await screen.findByText("No sessions available"),
    ).toBeInTheDocument();
  });

  it("should display all fetched sessions", async () => {
    renderComponent();

    expect(await screen.findAllByRole("heading", { level: 3 })).toHaveLength(
      sessionsList.length,
    );
  });

  it("should display an error messaage when fetching sessions fails");
});
