import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import SessionCard from "../../../components/SessionCard";
import { advandedSession } from "../../fixtures/sessions";

const mockOnDelete = vi.fn().mockResolvedValue(undefined);

const renderSession = (isAdmin: boolean) => {
  render(
    <MemoryRouter>
      <SessionCard
        session={advandedSession}
        isAdmin={isAdmin}
        onDelete={mockOnDelete}
      />
    </MemoryRouter>,
  );
};

describe("Actions", () => {
  it("should display the delete button for an admin", async () => {
    renderSession(true);

    expect(
      await screen.findByRole("button", { name: "Delete" }),
    ).toBeInTheDocument();
  });

  it("should not display the delete button for a non-admin", () => {
    renderSession(false);

    expect(
      screen.queryByRole("button", { name: "Delete" }),
    ).not.toBeInTheDocument();
  });

  it("should call onDelete with the session id when cliking delete", async () => {
    renderSession(true);

    const deleteButton = screen.getByRole("button", { name: "Delete" });

    fireEvent.click(deleteButton);

    expect(mockOnDelete).toHaveBeenCalledWith(advandedSession.id);
  });
});
