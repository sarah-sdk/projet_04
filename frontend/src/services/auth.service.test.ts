import { beforeEach, describe, expect, it, vi } from "vitest";
import { authService } from "./auth.service";
import { User } from "../types";
import api from "./api";

const user: User = {
  id: 1,
  email: "geralt@kaer-morhen.dev",
  firstName: "Geralt",
  lastName: "de Riv",
  admin: false,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

vi.mock("./api", () => ({
  default: {
    post: vi.fn(),
  },
}));

describe("AuthService", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  describe("logout", () => {
    beforeEach(() => {
      localStorage.setItem("token", "fake-token");
      localStorage.setItem("user", JSON.stringify(user));
    });

    it("should remove the token from localStorage", () => {
      expect(localStorage.getItem("token")).not.toBeNull();

      authService.logout();

      expect(localStorage.getItem("token")).toBeNull();
    });

    it("should remove the user from localStorage", () => {
      expect(localStorage.getItem("user")).not.toBeNull();

      authService.logout();

      expect(localStorage.getItem("user")).toBeNull();
    });
  });

  describe("getCurrentUser", () => {
    it("should return the current user when one exists", () => {
      localStorage.setItem("user", JSON.stringify(user));

      const expectedUser = authService.getCurrentUser();

      expect(expectedUser).toStrictEqual(user);
    });

    it("should return null when no user exists", () => {
      const expectedUser = authService.getCurrentUser();

      expect(expectedUser).toBeNull();
    });
  });

  describe("getToken", () => {
    it("should return the token when one exists", () => {
      localStorage.setItem("token", "fake-token");

      const expectedToken = authService.getToken();

      expect(expectedToken).toBe("fake-token");
    });

    it("should return null when no token exists", () => {
      const expectedToken = authService.getToken();

      expect(expectedToken).toBeNull();
    });
  });

  describe("isAuthenticated", () => {
    it("should return true when a token exists", () => {
      localStorage.setItem("token", "fake-token");

      const isAuthenticated = authService.isAuthenticated();

      expect(isAuthenticated).toBe(true);
    });

    it("should return false when no token exists", () => {
      const isAuthenticated = authService.isAuthenticated();

      expect(isAuthenticated).toBe(false);
    });
  });

  describe("updateCurrentUser", () => {
    it("should update the current user's information", () => {
      localStorage.setItem("user", JSON.stringify(user));

      const newEmailAddress = "geral@witcher.dev";
      const updatedUser = authService.updateCurrentUser({
        email: newEmailAddress,
      });

      expect(updatedUser?.email).toBe(newEmailAddress);
    });

    it("should preserve existing user properties when updating only some fields", () => {
      localStorage.setItem("user", JSON.stringify(user));

      const newEmailAdress = "geralt@witcher.dev";
      const updatedUser = authService.updateCurrentUser({
        email: newEmailAdress,
      });

      expect(updatedUser).toStrictEqual({
        ...user,
        email: newEmailAdress,
      });
    });

    it("should return null when no user exists", () => {
      const updatedUser = authService.updateCurrentUser({
        email: "geralt@witcher.dev",
      });

      expect(updatedUser).toBeNull();
    });
  });

  describe("login", () => {
    it("should call the API with the login credentials", async () => {
      vi.mocked(api.post).mockResolvedValue({
        data: {
          ...user,
          token: "fake-token",
        },
      });

      const credentials = {
        email: user.email,
        password: "testPassword",
      };

      await authService.login(credentials);

      expect(api.post).toHaveBeenCalledWith("/auth/login", credentials);
    });

    it("should store the token and user when login succeeds", async () => {
      const authResponse = {
        ...user,
        token: "fake-token",
      };

      vi.mocked(api.post).mockResolvedValue({
        data: authResponse,
      });

      const credentials = {
        email: user.email,
        password: "testPassword",
      };

      await authService.login(credentials);

      const storedUser = localStorage.getItem("user");
      expect(storedUser).not.toBeNull();
      expect(JSON.parse(storedUser!)).toStrictEqual(authResponse);

      const storedToken = localStorage.getItem("token");
      expect(storedToken).toBe("fake-token");
    });

    it("should not store anything when login response has no token", async () => {
      const authReponseWithoutToken = {
        ...user,
        token: undefined,
      };

      vi.mocked(api.post).mockResolvedValue({ data: authReponseWithoutToken });

      const credentials = {
        email: user.email,
        password: "testPassword",
      };

      await authService.login(credentials);

      expect(localStorage.getItem("token")).toBeNull();
      expect(localStorage.getItem("user")).toBeNull();
    });

    it("should return the authentication response", async () => {
      const authResponse = {
        ...user,
        token: "fake-token",
      };

      vi.mocked(api.post).mockResolvedValue({
        data: authResponse,
      });

      const credentials = {
        email: user.email,
        password: "testPassword",
      };

      const expectedUser = await authService.login(credentials);
      expect(expectedUser).toStrictEqual(authResponse);
    });

    it("should propagate the error when login fails", async () => {
      const error = new Error("Network error");

      vi.mocked(api.post).mockRejectedValue(error);

      const credentials = {
        email: user.email,
        password: "testPassword",
      };

      await expect(authService.login(credentials)).rejects.toThrow(
        "Network error",
      );
    });
  });

  describe("register", () => {
    it("should call the API with the registration data", async () => {
      vi.mocked(api.post).mockResolvedValue({
        data: {
          ...user,
          token: "fake-token",
        },
      });

      const newUser = {
        email: user.email,
        password: "testPassword",
        firstName: user.firstName,
        lastName: user.lastName,
      };

      await authService.register(newUser);

      expect(api.post).toHaveBeenCalledWith("/auth/register", newUser);
    });

    it("should store the token and user when registration succeeds", async () => {
      const authResponse = {
        ...user,
        token: "fake-token",
      };

      vi.mocked(api.post).mockResolvedValue({ data: authResponse });

      const newUser = {
        email: user.email,
        password: "testPassword",
        firstName: user.firstName,
        lastName: user.lastName,
      };

      await authService.register(newUser);

      const storedUser = localStorage.getItem("user");
      expect(storedUser).not.toBeNull();
      expect(JSON.parse(storedUser!)).toStrictEqual(authResponse);

      const storedToken = localStorage.getItem("token");
      expect(storedToken).toBe("fake-token");
    });

    it("should not store anything when register response has no token", async () => {
      const authReponseWithoutToken = {
        ...user,
        token: undefined,
      };

      vi.mocked(api.post).mockResolvedValue({ data: authReponseWithoutToken });

      const newUser = {
        email: user.email,
        password: "testPassword",
        firstName: user.firstName,
        lastName: user.lastName,
      };

      await authService.register(newUser);

      expect(localStorage.getItem("token")).toBeNull();
      expect(localStorage.getItem("user")).toBeNull();
    });

    it("should return the authentication response", async () => {
      const authResponse = {
        ...user,
        token: "fake-token",
      };

      vi.mocked(api.post).mockResolvedValue({
        data: authResponse,
      });

      const newUser = {
        email: user.email,
        password: "testPassword",
        firstName: user.firstName,
        lastName: user.lastName,
      };

      const expectedUser = await authService.register(newUser);
      expect(expectedUser).toStrictEqual(authResponse);
    });

    it("should propagate the error when registration fails", async () => {
      const error = new Error("Network error");

      vi.mocked(api.post).mockRejectedValue(error);

      const newUser = {
        email: user.email,
        password: "testPassword",
        firstName: user.firstName,
        lastName: user.lastName,
      };

      await expect(authService.register(newUser)).rejects.toThrow(
        "Network error",
      );
    });
  });
});
