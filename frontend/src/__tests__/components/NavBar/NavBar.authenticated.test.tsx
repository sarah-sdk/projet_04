import { describe, expect, it, vi } from "vitest";
import { useAuth } from "../../../contexts/AuthContext";
import { User } from "../../../types";
import { gandalf, geralt } from "../../fixtures/users";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Navbar from "../../../components/Navbar";

vi.mock("../../../contexts/AuthContext", () => ({
  useAuth: vi.fn(),
}));

const renderNavBar = (profile: User = geralt) => {
  vi.mocked(useAuth).mockReturnValue({
    user: profile,
    isAuthenticated: true,
  } as ReturnType<typeof useAuth>);

  render(
    <MemoryRouter>
      <Navbar />
    </MemoryRouter>,
  );
};

describe("Authenticated User", () => {
  it("should display Sessions, Profile and Logout links when user is authenticated", async () => {
    renderNavBar();

    expect(await screen.findAllByRole("link")).toHaveLength(3);
    expect(
      await screen.findByRole("link", { name: "Yoga Studio" }),
    ).toBeInTheDocument();
    expect(
      await screen.findByRole("link", { name: "Sessions" }),
    ).toBeInTheDocument();
    expect(
      await screen.findByRole("link", { name: "Profile" }),
    ).toBeInTheDocument();
    expect(
      await screen.findByRole("button", { name: "Logout" }),
    ).toBeInTheDocument();
  });

  it("should display Create Session link when user is an admin", async () => {
    renderNavBar(gandalf);

    expect(
      await screen.findByRole("link", { name: "Create Session" }),
    ).toBeInTheDocument();
  });

  it("should not display Create Session link when user is not an admin", () => {
    renderNavBar();

    expect(
      screen.queryByRole("link", { name: "Create Session" }),
    ).not.toBeInTheDocument();
  });
});
