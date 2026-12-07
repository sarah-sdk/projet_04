import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { MemoryRouter } from "react-router-dom";
import api from "../services/api";
import { useRequireAuth } from "../hooks/useRequireAuth";
import { authService } from "../services/auth.service";
import Profile from "./Profile";
import { User } from "../types";
import { gandalf, geralt } from "../__tests__/fixtures/users";

const user = { ...geralt };

const admin = { ...gandalf };

const headers = {
  headers: {
    Authorization: "Bearer fake-token",
  },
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
    post: vi.fn(),
    delete: vi.fn(),
  },
}));

const navigateSpy = vi.fn();

vi.mock("react-router-dom", async (importOriginal) => {
  const actual = await importOriginal<typeof import("react-router-dom")>();
  return {
    ...actual,
    useNavigate: () => navigateSpy,
  };
});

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

  describe("Navigation", () => {
    it("should navigate back to the sessions page when Back to Sessions button is called", async () => {
      renderProfile();

      const backButton = await screen.findByRole("button", {
        name: "Back to Sessions",
      });

      fireEvent.click(backButton);

      expect(navigateSpy).toHaveBeenCalledWith("/sessions");
    });
  });

  describe("Account deletion", () => {
    it("should ask for confirmation before deleting the account", async () => {
      const confirmSpy = vi.spyOn(window, "confirm").mockReturnValue(false);

      renderProfile();

      const deleteButton = await screen.findByRole("button", {
        name: "Delete Account",
      });

      fireEvent.click(deleteButton);

      expect(confirmSpy).toHaveBeenCalledWith(
        "Are you sure you want to delete your account? This action cannot be undone.",
      );

      confirmSpy.mockRestore();
    });
    it("should not delete the account when confirmation is canceled");
    it("should call the API when account deletion is confirmed", async () => {
      const confirmSpy = vi.spyOn(window, "confirm").mockReturnValue(true);

      renderProfile();

      const deleteButton = await screen.findByRole("button", {
        name: "Delete Account",
      });

      fireEvent.click(deleteButton);

      expect(api.delete).toHaveBeenCalledWith(`/user/${user.id}`, headers);

      confirmSpy.mockRestore();
    });
    it("should log out the user after successful account deletion");
    it("should redirect to the login page after successful deletion");
    it("should display an error message when account deletion fails");
  });

  describe("Admin promotion", () => {
    it("should call the API when the Promote to Admin button is clicked", async () => {
      vi.mocked(api.post).mockResolvedValue({
        data: {
          ...user,
          admin: true,
        },
      });

      renderProfile();

      const promoteButton = await screen.findByRole("button", {
        name: "Promote to Admin (Dev)",
      });

      fireEvent.click(promoteButton);

      expect(api.post).toHaveBeenCalledWith("/user/promote-admin", {}, headers);
    });

    it("should update user information after successful promotion", async () => {
      vi.mocked(api.post).mockResolvedValue({
        data: {
          ...user,
          admin: true,
        },
      });

      renderProfile();

      const promoteButton = await screen.findByRole("button", {
        name: "Promote to Admin (Dev)",
      });

      expect(screen.queryByText("Administrator")).not.toBeInTheDocument();

      fireEvent.click(promoteButton);

      expect(await screen.findByText("Administrator")).toBeInTheDocument();
    });

    it("should display an error message when promotion fails", async () => {
      vi.mocked(api.post).mockRejectedValue(new Error("Network error"));

      renderProfile();

      const promoteButton = await screen.findByRole("button", {
        name: "Promote to Admin (Dev)",
      });

      fireEvent.click(promoteButton);

      expect(
        await screen.findByText("Failed to promote to admin"),
      ).toBeInTheDocument();
    });

    it(
      "should disabled the Promote to Admin button while promotion is in progress",
    );
  });
});
