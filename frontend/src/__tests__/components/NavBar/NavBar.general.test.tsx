import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import Navbar from "../../../components/Navbar";
import { useAuth } from "../../../contexts/AuthContext";

vi.mock("../../../contexts/AuthContext", () => ({
  useAuth: vi.fn(),
}));

const navigateSpy = vi.fn();

vi.mock("react-router-dom", async (importOriginal) => {
  const actual = await importOriginal<typeof import("react-router-dom")>();
  return {
    ...actual,
    useNavigate: () => navigateSpy,
  };
});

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

describe("General Display", () => {
  it("should display the application menu", async () => {
    renderNavBar();
    expect(
      await screen.findByRole("link", { name: "Yoga Studio" }),
    ).toBeInTheDocument();
  });

  it("should navigate to home when clicking on the application name", async () => {
    render(
      <MemoryRouter initialEntries={["/profile"]}>
        <Navbar />
        <Routes>
          <Route path="/" element={<h1>Home Page</h1>} />
          <Route path="/profile" element={<h1>Profile Page</h1>} />
        </Routes>
      </MemoryRouter>,
    );

    const logoLink = screen.getByRole("link", {
      name: "Yoga Studio",
    });

    fireEvent.click(logoLink);

    expect(
      await screen.findByRole("heading", { name: "Home Page" }),
    ).toBeInTheDocument();
  });
});
