import { describe, expect, it } from "vitest";
import { renderSessionDetail } from "./helpers/renderSessionDetail";
import {
  adminUser,
  sessionWithoutParticipants,
} from "../../fixtures/sessionDetail";
import { fireEvent, screen } from "@testing-library/react";
import { confirmSpy, headers, mockDelete } from "../../fixtures/mocks";

describe("Admin", () => {
  it("should display Edit and Delete buttons for admin", async () => {
    renderSessionDetail(sessionWithoutParticipants, adminUser);

    expect(
      await screen.findByRole("button", { name: "Edit" }),
    ).toBeInTheDocument();
    expect(
      await screen.findByRole("button", { name: "Delete" }),
    ).toBeInTheDocument();
  });

  it("should not display Edit and Delete buttons for regular user", () => {
    renderSessionDetail(sessionWithoutParticipants);

    expect(
      screen.queryByRole("button", { name: "Edit" }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Delete" }),
    ).not.toBeInTheDocument();
  });

  it("should navigate to edit page when clicking Edit", async () => {
    renderSessionDetail(sessionWithoutParticipants, adminUser);

    const editButton = await screen.findByRole("button", { name: "Edit" });

    fireEvent.click(editButton);

    expect(
      await screen.findByRole("heading", { name: "Edit page" }),
    ).toBeInTheDocument();
  });

  it("should ask for confirmation before deleting", async () => {
    const mockConfirmSpy = confirmSpy.mockReturnValue(false);

    renderSessionDetail(sessionWithoutParticipants, adminUser);

    const deleteButton = await screen.findByRole("button", { name: "Delete" });

    fireEvent.click(deleteButton);

    expect(mockConfirmSpy).toHaveBeenCalledWith(
      "Are you sure you want to delete this session?",
    );
  });

  it("should not delete session when confirmation is canceled", async () => {
    confirmSpy.mockReturnValue(false);

    renderSessionDetail(sessionWithoutParticipants, adminUser);

    const deleteButton = await screen.findByRole("button", { name: "Delete" });
    fireEvent.click(deleteButton);

    expect(mockDelete).not.toHaveBeenCalled();
  });

  it("should delete session when confirmation is accepted", async () => {
    confirmSpy.mockReturnValue(true);

    renderSessionDetail(sessionWithoutParticipants, adminUser);

    const deleteButton = await screen.findByRole("button", { name: "Delete" });
    fireEvent.click(deleteButton);

    expect(mockDelete).toHaveBeenCalledWith(
      `/session/${sessionWithoutParticipants.id}`,
      headers,
    );
  });

  it("should navigate to sessions after successful deletion", async () => {
    confirmSpy.mockReturnValue(true);

    renderSessionDetail(sessionWithoutParticipants, adminUser);

    const deleteButton = await screen.findByRole("button", { name: "Delete" });
    fireEvent.click(deleteButton);

    expect(
      await screen.findByRole("heading", { name: "Sessions" }),
    ).toBeInTheDocument();
  });

  it("should display alert when deletion fails");
});
