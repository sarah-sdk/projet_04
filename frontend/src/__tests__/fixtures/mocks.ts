import { vi } from "vitest";
import { useRequireAuth } from "../../hooks/useRequireAuth";
import api from "../../services/api";
import { authService } from "../../services/auth.service";
import userEvent from "@testing-library/user-event";
import { screen } from "@testing-library/react";
import { geralt } from "./users";

vi.mock("../../services/api", () => ({
  default: {
    get: vi.fn(),
    delete: vi.fn(),
    post: vi.fn(),
  },
}));

vi.mock("../../services/auth.service", () => ({
  authService: {
    getToken: vi.fn(),
    login: vi.fn(),
    register: vi.fn(),
  },
}));

vi.mock("../../hooks/useRequireAuth", () => ({
  useRequireAuth: vi.fn(),
}));

export const mockGet = vi.mocked(api.get);
export const mockDelete = vi.mocked(api.delete);
export const mockPost = vi.mocked(api.post);

export const mockGetToken = vi.mocked(authService.getToken);
export const mockLogin = vi.mocked(authService.login);
export const mockRegister = vi.mocked(authService.register);

export const mockUseRequireAuth = vi.mocked(useRequireAuth);

export const confirmSpy = vi.spyOn(window, "confirm");

export const headers = {
  headers: {
    Authorization: "Bearer fake-token",
  },
};

export const fillLoginForm = async (
  user: ReturnType<typeof userEvent.setup>,
  options?: {
    email?: string;
    password?: string;
  },
) => {
  const values = {
    email: "geralt@witcher.dev",
    password: "myPassword123!",
    ...options,
  };

  await user.type(screen.getByLabelText("Email"), values.email);
  await user.type(screen.getByLabelText("Password"), values.password);
};

export const authResponse = {
  ...geralt,
  token: "fake-token",
};
