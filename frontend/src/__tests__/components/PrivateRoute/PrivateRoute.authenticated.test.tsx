import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import PrivateRoute from "../../../components/PrivateRoute";
import { useAuth } from "../../../contexts/AuthContext";
import { geralt } from "../../fixtures/users";

vi.mock("../../../contexts/AuthContext", () => ({
  useAuth: vi.fn(),
}));

describe("Authenticated", () => {
  it("should render children when user is authenticated", async () => {
    vi.mocked(useAuth).mockReturnValue({
      user: geralt,
      isAuthenticated: true,
    } as ReturnType<typeof useAuth>);

    render(
      <MemoryRouter>
        <PrivateRoute>
          <h1>Test component</h1>
        </PrivateRoute>
      </MemoryRouter>,
    );

    expect(
      await screen.findByRole("heading", { name: "Test component" }),
    ).toBeInTheDocument();
  });
});
