import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import PrivateRoute from "../../../components/PrivateRoute";
import { useAuth } from "../../../contexts/AuthContext";

vi.mock("../../../contexts/AuthContext", () => ({
  useAuth: vi.fn(),
}));

describe("Unauthenticated", () => {
  it("should redirect to login when user is not authenticated", async () => {
    vi.mocked(useAuth).mockReturnValue({
      isAuthenticated: false,
    } as ReturnType<typeof useAuth>);

    render(
      <MemoryRouter>
        <PrivateRoute>
          <h1>Test component</h1>
        </PrivateRoute>
        <Routes>
          <Route path="/login" element={<h1>Login Page</h1>} />
        </Routes>
      </MemoryRouter>,
    );

    expect(
      screen.queryByRole("heading", { name: "Test component" }),
    ).not.toBeInTheDocument();
    expect(
      await screen.findByRole("heading", { name: "Login Page" }),
    ).toBeInTheDocument();
  });
});
