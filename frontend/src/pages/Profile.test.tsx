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
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

const admin: User = {
  id: 2,
  email: "gandalf@middle-earth.dev",
  firstName: "Gandalf",
  lastName: "le Gris",
  admin: true,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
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

const renderProfile = (profile: User = user) => {
  vi.mocked(useRequireAuth).mockReturnValue({
    user: profile,
  } as ReturnType<typeof useRequireAuth>);

  vi.mocked(authService.getToken).mockReturnValue("fake-token");

  vi.mocked(api.get).mockResolvedValue({
    data: profile,
  });

  return render(
    <MemoryRouter>
      <Profile />
    </MemoryRouter>,
  );
};

function createDeferred<T>() {
  let resolve!: (value: T) => void;

  const promise = new Promise<T>((res) => {
    resolve = res;
  });

  return { promise, resolve };
}

const originalViteEnv = import.meta.env.DEV;

beforeEach(() => {
  import.meta.env.DEV = originalViteEnv;
});

describe("Profile", () => {
  describe("User information display", () => {
    it("should display the user's first name", async () => {
      renderProfile();

      expect(await screen.findByText(user.firstName)).toBeInTheDocument();
    });

    it("should display the user's last name", async () => {
      renderProfile();

      expect(await screen.findByText(user.lastName)).toBeInTheDocument();
    });

    it("should display the user's email address", async () => {
      renderProfile();

      expect(await screen.findByText(user.email)).toBeInTheDocument();
    });

    it("should display the user's account type", async () => {
      renderProfile();

      expect(await screen.findByText("User")).toBeInTheDocument();
    });

    it("should display the user's registration date in the correct format", async () => {
      const expectedDate = new Date(user.createdAt).toLocaleDateString(
        "en-US",
        {
          year: "numeric",
          month: "long",
          day: "numeric",
        },
      );

      renderProfile();

      expect(await screen.findByText(expectedDate)).toBeInTheDocument();
    });
  });

  describe("Administrator features", () => {
    it("should display the Administrator account type for an admin user", async () => {
      renderProfile(admin);

      expect(await screen.findByText("Administrator")).toBeInTheDocument();
    });

    it("should not display the Promote to Admin button for an admin user", () => {
      renderProfile(admin);

      expect(
        screen.queryByRole("button", { name: "Promote to Admin (Dev)" }),
      ).not.toBeInTheDocument();
    });

    it("should display the Promote to Admin button for a non-admin user in development mode", async () => {
      renderProfile(user);

      expect(
        await screen.findByRole("button", { name: "Promote to Admin (Dev)" }),
      ).toBeInTheDocument();
    });

    it("should not display the Promote to Admin button outside development mode", () => {
      import.meta.env.DEV = false;
      renderProfile(user);

      expect(
        screen.queryByRole("button", { name: "Promote to Admin (Dev)" }),
      ).not.toBeInTheDocument();
    });
  });

  describe("Data loading", () => {
    it("should display a loading message while fetching user information", async () => {
      const deferred = createDeferred<{ data: User }>();

      vi.mocked(useRequireAuth).mockReturnValue({ user } as ReturnType<
        typeof useRequireAuth
      >);
      vi.mocked(authService.getToken).mockReturnValue("fake-token");
      vi.mocked(api.get).mockReturnValue(deferred.promise);

      render(
        <MemoryRouter>
          <Profile />
        </MemoryRouter>,
      );

      expect(await screen.findByText("Loading profile...")).toBeInTheDocument();
    });

    it("should hide the loading message after data has been loaded", async () => {
      const deferred = createDeferred<{ data: User }>();

      vi.mocked(useRequireAuth).mockReturnValue({ user } as ReturnType<
        typeof useRequireAuth
      >);
      vi.mocked(authService.getToken).mockReturnValue("fake-token");
      vi.mocked(api.get).mockReturnValue(deferred.promise);

      render(
        <MemoryRouter>
          <Profile />
        </MemoryRouter>,
      );

      deferred.resolve({ data: user });

      expect(await screen.findByText("Geralt")).toBeInTheDocument();

      expect(screen.queryByText("Loading profile...")).not.toBeInTheDocument();
    });
  });

  describe("Error handling", () => {
    it("should display an error message when the API request fails", async () => {
      vi.mocked(useRequireAuth).mockReturnValue({ user } as ReturnType<
        typeof useRequireAuth
      >);
      vi.mocked(authService.getToken).mockReturnValue("fake-token");
      vi.mocked(api.get).mockRejectedValue(new Error("Network error"));

      render(
        <MemoryRouter>
          <Profile />
        </MemoryRouter>,
      );

      expect(
        await screen.findByText("Failed to load user information"),
      ).toBeInTheDocument();
      expect(screen.queryByText(user.firstName)).not.toBeInTheDocument();
    });

    it("should display an error message when no user information is returned", async () => {
      vi.mocked(useRequireAuth).mockReturnValue({ user } as ReturnType<
        typeof useRequireAuth
      >);
      vi.mocked(authService.getToken).mockReturnValue("fake-token");
      vi.mocked(api.get).mockResolvedValue({ data: null });

      render(
        <MemoryRouter>
          <Profile />
        </MemoryRouter>,
      );

      expect(
        await screen.findByText("No user information was found."),
      ).toBeInTheDocument();
      expect(screen.queryByText(user.firstName)).not.toBeInTheDocument();
    });
  });
});
