import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import Navbar from "../../../components/Navbar";
import { useAuth } from "../../../contexts/AuthContext";

vi.mock("../../../contexts/AuthContext", () => ({
  useAuth: vi.fn(),
}));

const renderNavBar = () => {
  vi.mocked(useAuth).mockReturnValue({
    user: null,
    isAuthenticated: false,
  } as ReturnType<typeof useAuth>);

  render(
    <MemoryRouter>
      <Navbar />
    </MemoryRouter>,
  );
};

describe("Unauthenticated User", () => {
  it("should display Login and Register  links when user is not authenticated", async () => {
    renderNavBar();

    expect(await screen.findAllByRole("link")).toHaveLength(3);
    expect(
      await screen.findByRole("link", { name: "Yoga Studio" }),
    ).toBeInTheDocument();
    expect(
      await screen.findByRole("link", { name: "Login" }),
    ).toBeInTheDocument();
    expect(
      await screen.findByRole("link", { name: "Register" }),
    ).toBeInTheDocument();
  });

  it("should navigate to login when cliking Login", async () => {
    render(
      <MemoryRouter initialEntries={["/"]}>
        <Navbar />
        <Routes>
          <Route path="/" element={<h1>Home Page</h1>} />
          <Route path="/login" element={<h1>Login Page</h1>} />
        </Routes>
      </MemoryRouter>,
    );

    const loginLink = screen.getByRole("link", { name: "Login" });

    fireEvent.click(loginLink);

    expect(await screen.findByRole("heading", { name: "Login Page" }));
  });

  it("should navigate to register when cliking Register", async () => {
    render(
      <MemoryRouter initialEntries={["/"]}>
        <Navbar />
        <Routes>
          <Route path="/" element={<h1>Home Page</h1>} />
          <Route path="/register" element={<h1>Register Page</h1>} />
        </Routes>
      </MemoryRouter>,
    );

    const registerLink = screen.getByRole("link", { name: "Register" });

    fireEvent.click(registerLink);

    expect(await screen.findByRole("heading", { name: "Register Page" }));
  });

  it("should not display authenticated user links when user is not authenticated", () => {
    renderNavBar();

    expect(
      screen.queryByRole("link", { name: "Profile" }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: "Sessions" }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: "Create Session" }),
    ).not.toBeInTheDocument();
  });
});
