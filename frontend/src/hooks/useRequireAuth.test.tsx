import { beforeEach, describe, expect, it, vi } from "vitest";
import { useAuth } from "../contexts/AuthContext";
import { geralt } from "../__tests__/fixtures/users";
import { renderHook } from "@testing-library/react";
import { useRequireAuth } from "./useRequireAuth";

vi.mock("../contexts/AuthContext", () => ({
  useAuth: vi.fn(),
}));

describe("useRequireAuth", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it("should return the authentication context when a user is authenticated", () => {
    vi.mocked(useAuth).mockReturnValue({
      user: geralt,
      isAuthenticated: true,
      login: vi.fn(),
      logout: vi.fn(),
      register: vi.fn(),
    });

    const { result } = renderHook(() => useRequireAuth());

    expect(result.current.user).toStrictEqual(geralt);
    expect(result.current.isAuthenticated).toBe(true);
    expect(result.current.login).toBeTypeOf("function");
    expect(result.current.logout).toBeTypeOf("function");
    expect(result.current.register).toBeTypeOf("function");
  });

  it("should throw an error when no user is authenticated", () => {
    vi.mocked(useAuth).mockReturnValue({
      user: null,
      isAuthenticated: false,
      login: vi.fn(),
      logout: vi.fn(),
      register: vi.fn(),
    });

    expect(() => renderHook(() => useRequireAuth())).toThrow(
      "useRequireAuth doit être utilisé avec un utilisateur connecté",
    );
  });
});
