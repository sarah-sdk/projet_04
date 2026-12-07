import { describe, expect, it, vi } from "vitest";
import { authService } from "../../../services/auth.service";
import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import Navbar from "../../../components/Navbar";
import { useAuth } from "../../../contexts/AuthContext";
import { geralt } from "../../fixtures/users";

vi.mock("../../../services/auth.service", () => ({
  authService: {
    logout: vi.fn(),
  },
}));

vi.mock("../../../contexts/AuthContext", () => ({
  useAuth: vi.fn(),
}));

const renderNavBar = () => {
  vi.mocked(useAuth).mockReturnValue({
    user: geralt,
    isAuthenticated: true,
  } as ReturnType<typeof useAuth>);

  render(
    <MemoryRouter>
      <Navbar />
    </MemoryRouter>,
  );
};

describe("Logout", () => {
  it("should call authService.logout when clicking Logout", async () => {
    renderNavBar();

    const logoutButton = await screen.findByRole("button", { name: "Logout" });

    fireEvent.click(logoutButton);

    expect(authService.logout).toHaveBeenCalled();
  });

  it("should redirect to login after successful logout", async () => {
    render(
      <MemoryRouter initialEntries={["/profile"]}>
        <Navbar />
        <Routes>
          <Route path="/profile" element={<h1>Profile Page</h1>} />
          <Route path="/login" element={<h1>Login Page</h1>} />
        </Routes>
      </MemoryRouter>,
    );

    const logoutButton = screen.getByRole("button", { name: "Logout" });

    fireEvent.click(logoutButton);

    expect(
      await screen.findByRole("heading", { name: "Login Page" }),
    ).toBeInTheDocument();
  });
});
