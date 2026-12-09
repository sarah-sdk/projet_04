import { vi } from "vitest";
import { useRequireAuth } from "../../hooks/useRequireAuth";
import api from "../../services/api";
import { authService } from "../../services/auth.service";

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
  },
}));

vi.mock("../../hooks/useRequireAuth", () => ({
  useRequireAuth: vi.fn(),
}));

export const mockGet = vi.mocked(api.get);
export const mockDelete = vi.mocked(api.delete);
export const mockPost = vi.mocked(api.post);

export const mockGetToken = vi.mocked(authService.getToken);

export const mockUseRequiredAuth = vi.mocked(useRequireAuth);

export const confirmSpy = vi.spyOn(window, "confirm");

export const headers = {
  headers: {
    Authorization: "Bearer fake-token",
  },
};
