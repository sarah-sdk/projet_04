import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { MemoryRouter } from "react-router-dom";
import api from "../services/api";
import { useRequireAuth } from "../hooks/useRequireAuth";
import { authService } from "../services/auth.service";
import Profile from "./Profile";
import { User } from "../types";

const user: User = {
  id: 1,
  email: "geralt@kaer-morhen.dev",
  firstName: "Geralt",
  lastName: "de Riv",
  admin: false,
  createdAt: new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }),
  updatedAt: new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }),
};

vi.mock("../hooks/useRequireAuth", () => ({
  useRequireAuth: vi.fn(),
}));

vi.mock("../services/auth.service", () => ({
  authService: {
    getToken: vi.fn(),
  },
}));

vi.mock("../services/api", () => ({
  default: {
    get: vi.fn(),
  },
}));

beforeEach(() => {
  vi.mocked(useRequireAuth).mockReturnValue({ user } as ReturnType<
    typeof useRequireAuth
  >);

  vi.mocked(authService.getToken).mockReturnValue("fake-token");

  vi.mocked(api.get).mockResolvedValue({ data: user });
});

describe("Profile", () => {
  it("should display the user's first name", async () => {
    render(
      <MemoryRouter>
        <Profile />
      </MemoryRouter>,
    );

    expect(await screen.findByText(user.firstName)).toBeInTheDocument();
  });

  it("should display the user's last name", async () => {
    render(
      <MemoryRouter>
        <Profile />
      </MemoryRouter>,
    );

    expect(await screen.findByText(user.lastName)).toBeInTheDocument();
  });

  it("should display the user's email address", async () => {
    render(
      <MemoryRouter>
        <Profile />
      </MemoryRouter>,
    );

    expect(await screen.findByText(user.email)).toBeInTheDocument();
  });

  it("should display the user's account type", async () => {
    render(
      <MemoryRouter>
        <Profile />
      </MemoryRouter>,
    );

    expect(await screen.findByText("User")).toBeInTheDocument();
  });

  it("should display the user's registration date in the correct format", async () => {
    render(
      <MemoryRouter>
        <Profile />
      </MemoryRouter>,
    );

    expect(await screen.findByText(user.createdAt)).toBeInTheDocument();
  });
});
