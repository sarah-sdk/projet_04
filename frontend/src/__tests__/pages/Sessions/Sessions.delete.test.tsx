import { afterEach, describe, expect, it, vi } from "vitest";
import { advandedSession, newbieSession } from "../../fixtures/sessions";
import { useRequireAuth } from "../../../hooks/useRequireAuth";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Sessions from "../../../pages/Sessions";
import api from "../../../services/api";
import { gandalf } from "../../fixtures/users";
import { authService } from "../../../services/auth.service";

vi.mock("../../../hooks/useRequireAuth", () => ({
  useRequireAuth: vi.fn(),
}));

vi.mock("../../../services/api", () => ({
  default: {
    get: vi.fn(),
    delete: vi.fn(),
  },
}));

vi.mock("../../../services/auth.service", () => ({
  authService: {
    getToken: vi.fn(),
  },
}));

const headers = {
  headers: {
    Authorization: "Bearer fake-token",
  },
};

const renderComponent = () => {
  vi.mocked(useRequireAuth).mockReturnValue({
    user: gandalf,
    isAuthenticated: true,
  } as ReturnType<typeof useRequireAuth>);

  vi.mocked(api.get).mockResolvedValue({
    data: [newbieSession, advandedSession],
  });

  vi.mocked(authService.getToken).mockReturnValue("fake-token");

  render(
    <MemoryRouter>
      <Sessions />
    </MemoryRouter>,
  );
};

describe("Delete", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("should not delete a session when confirmation is cancelled", async () => {
    const confirmSpy = vi.spyOn(window, "confirm").mockReturnValue(false);

    renderComponent();

    const sessionTitle = await screen.findByRole("heading", {
      name: newbieSession.name,
    });
    const sessionCard = sessionTitle.parentElement!;
    const deleteButton = within(sessionCard).getByRole("button", {
      name: "Delete",
    });

    fireEvent.click(deleteButton);

    expect(confirmSpy).toHaveBeenCalledWith(
      "Are you sure you want to delete this session?",
    );
    expect(api.delete).not.toHaveBeenCalled();

    confirmSpy.mockRestore();
  });

  it("should delete a session when confirmation is accepted");

  it("should call the delete API with the session id", async () => {
    const confirmSpy = vi.spyOn(window, "confirm").mockReturnValue(true);

    renderComponent();

    const sessionTitle = await screen.findByRole("heading", {
      name: newbieSession.name,
    });
    const sessionCard = sessionTitle.parentElement!;
    const deleteButton = within(sessionCard).getByRole("button", {
      name: "Delete",
    });

    fireEvent.click(deleteButton);

    expect(api.delete).toHaveBeenCalledWith(
      `/session/${newbieSession.id}`,
      headers,
    );

    confirmSpy.mockRestore();
  });

  it("should include the authorization token when deleting a session");

  it("should refresh the session list after a successful deletion");

  it("should display an alert when session deletion fails");
});
