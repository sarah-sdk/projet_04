import { beforeEach, describe, expect, it, vi } from "vitest";
import { authService } from "../services/auth.service";
import { geralt } from "../__tests__/fixtures/users";
import { renderHook } from "@testing-library/react";
import { AuthProvider, useAuth } from "./AuthContext";
import { act } from "react";
import { AuthResponse } from "../types";

vi.mock("../services/auth.service", () => ({
  authService: {
    getCurrentUser: vi.fn(),
    isAuthenticated: vi.fn(),
    login: vi.fn(),
    register: vi.fn(),
    logout: vi.fn(),
  },
}));

const authResponse = {
  ...geralt,
  token: "fake-token",
};

const credentials = {
  email: geralt.email,
  password: "fake-password",
};

const newUser = {
  email: geralt.email,
  password: "fake-password",
  firstName: geralt.firstName,
  lastName: geralt.lastName,
};

describe("AuthContext", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  describe("initialization", () => {
    it("should initialize with the current user", () => {
      vi.mocked(authService.getCurrentUser).mockReturnValue(geralt);

      const { result } = renderHook(() => useAuth(), { wrapper: AuthProvider });

      expect(result.current.user).toStrictEqual(geralt);
      expect(authService.getCurrentUser).toHaveBeenCalledOnce();
    });

    it("should initialize as authenticated when a token exists", () => {
      vi.mocked(authService.isAuthenticated).mockReturnValue(true);

      const { result } = renderHook(() => useAuth(), { wrapper: AuthProvider });

      expect(result.current.isAuthenticated).toBe(true);
      expect(authService.isAuthenticated).toHaveBeenCalledOnce();
    });

    it("should initialize as unauthenticated when no token exists", () => {
      vi.mocked(authService.isAuthenticated).mockReturnValue(false);

      const { result } = renderHook(() => useAuth(), { wrapper: AuthProvider });

      expect(result.current.isAuthenticated).toBe(false);
      expect(authService.isAuthenticated).toHaveBeenCalledOnce();
    });
  });

  describe("login", () => {
    it("should update the context after a successful login", async () => {
      vi.mocked(authService.getCurrentUser).mockReturnValueOnce(null);
      vi.mocked(authService.isAuthenticated).mockReturnValueOnce(false);

      vi.mocked(authService.login).mockResolvedValue(authResponse);
      vi.mocked(authService.getCurrentUser).mockReturnValue(geralt);
      vi.mocked(authService.isAuthenticated).mockReturnValue(true);

      const { result } = renderHook(() => useAuth(), { wrapper: AuthProvider });

      expect(result.current.user).toBeNull();
      expect(result.current.isAuthenticated).toBe(false);

      await act(async () => {
        await result.current.login(credentials);
      });

      expect(result.current.user).toStrictEqual(geralt);
      expect(result.current.isAuthenticated).toBe(true);

      expect(authService.login).toHaveBeenCalledWith(credentials);
    });

    it("should return the authentication response after login", async () => {
      vi.mocked(authService.getCurrentUser).mockReturnValue(geralt);
      vi.mocked(authService.isAuthenticated).mockReturnValue(true);
      vi.mocked(authService.login).mockResolvedValue(authResponse);

      const { result } = renderHook(() => useAuth(), { wrapper: AuthProvider });

      let response: AuthResponse | undefined;

      await act(async () => {
        response = await result.current.login(credentials);
      });

      expect(response).toStrictEqual(authResponse);
    });
  });

  describe("registration", () => {
    it("should update the context after a successful registration", async () => {
      vi.mocked(authService.getCurrentUser).mockReturnValueOnce(null);
      vi.mocked(authService.isAuthenticated).mockReturnValueOnce(false);

      vi.mocked(authService.register).mockResolvedValue(authResponse);
      vi.mocked(authService.getCurrentUser).mockReturnValue(geralt);
      vi.mocked(authService.isAuthenticated).mockReturnValue(true);

      const { result } = renderHook(() => useAuth(), { wrapper: AuthProvider });

      expect(result.current.user).toBeNull();
      expect(result.current.isAuthenticated).toBe(false);

      await act(async () => {
        await result.current.register(newUser);
      });

      expect(result.current.user).toStrictEqual(geralt);
      expect(result.current.isAuthenticated).toBe(true);

      expect(authService.register).toHaveBeenCalledWith(newUser);
    });

    it("should return the authentication response after registration", async () => {
      vi.mocked(authService.getCurrentUser).mockReturnValue(geralt);
      vi.mocked(authService.isAuthenticated).mockReturnValue(true);
      vi.mocked(authService.register).mockResolvedValue(authResponse);

      const { result } = renderHook(() => useAuth(), { wrapper: AuthProvider });

      let response: AuthResponse | undefined;

      await act(async () => {
        response = await result.current.register(newUser);
      });

      expect(response).toStrictEqual(authResponse);
    });
  });

  describe("logout", () => {
    it("should call authService.logout when logging out", () => {
      vi.mocked(authService.getCurrentUser).mockReturnValue(geralt);
      vi.mocked(authService.isAuthenticated).mockReturnValue(true);

      const { result } = renderHook(() => useAuth(), { wrapper: AuthProvider });

      expect(result.current.user).toStrictEqual(geralt);
      expect(result.current.isAuthenticated).toBe(true);

      act(() => {
        result.current.logout();
      });

      expect(authService.logout).toHaveBeenCalled();
    });

    it("should reset the context state after logout", () => {
      vi.mocked(authService.getCurrentUser).mockReturnValue(geralt);
      vi.mocked(authService.isAuthenticated).mockReturnValue(true);

      const { result } = renderHook(() => useAuth(), { wrapper: AuthProvider });

      expect(result.current.user).toStrictEqual(geralt);
      expect(result.current.isAuthenticated).toBe(true);

      act(() => {
        result.current.logout();
      });

      expect(result.current.user).toBeNull();
      expect(result.current.isAuthenticated).toBe(false);
    });
  });

  describe("useAuth hook", () => {
    it("should return the auth context when used inside AuthProvider", () => {
      vi.mocked(authService.getCurrentUser).mockReturnValue(geralt);
      vi.mocked(authService.isAuthenticated).mockReturnValue(true);

      const { result } = renderHook(() => useAuth(), { wrapper: AuthProvider });

      expect(result.current.user).toStrictEqual(geralt);
      expect(result.current.isAuthenticated).toBe(true);
      expect(result.current.login).toBeTypeOf("function");
      expect(result.current.logout).toBeTypeOf("function");
      expect(result.current.register).toBeTypeOf("function");
    });

    it("should throw an error when used outside AuthProvider", () => {
      expect(() => renderHook(() => useAuth())).toThrow(
        "useAuth doit être utilisé dans un AuthProvider",
      );
    });
  });
});
