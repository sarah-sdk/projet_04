import { describe, expect, it } from "vitest";
import { renderSessionDetail } from "./helpers/renderSessionDetail";
import {
  regularUser,
  sessionWithoutParticipants,
  sessionWithParticipant,
} from "../../fixtures/sessionDetail";
import { fireEvent, screen } from "@testing-library/react";
import { headers, mockDelete, mockGet, mockPost } from "../../fixtures/mocks";

describe("Participation", () => {
  it("should display Join Session when user is not participating", async () => {
    renderSessionDetail(sessionWithoutParticipants);

    expect(
      await screen.findByRole("button", { name: "Join Session" }),
    ).toBeInTheDocument();
  });

  it("should display Leave Session when user is participating", async () => {
    renderSessionDetail(sessionWithParticipant);

    expect(
      await screen.findByRole("button", { name: "Leave Session" }),
    ).toBeInTheDocument();
  });

  it("should call participate API when joining", async () => {
    renderSessionDetail(sessionWithoutParticipants);

    const joinButton = await screen.findByRole("button", {
      name: "Join Session",
    });
    fireEvent.click(joinButton);

    expect(mockPost).toHaveBeenCalledWith(
      `/session/${sessionWithoutParticipants.id}/participate/${regularUser.id}`,
      {},
      headers,
    );
  });

  it("should refresh session after joining", async () => {
    renderSessionDetail(sessionWithoutParticipants);
    mockGet.mockResolvedValue({
      data: {
        ...sessionWithoutParticipants,
        users: [regularUser.id],
      },
    });

    const joinButton = await screen.findByRole("button", {
      name: "Join Session",
    });
    fireEvent.click(joinButton);

    expect(
      await screen.findByRole("button", { name: "Leave Session" }),
    ).toBeInTheDocument();
  });

  it("should display alert when joining fails");

  it("should call unparticipate API when leaving", async () => {
    renderSessionDetail(sessionWithParticipant);

    const leaveButton = await screen.findByRole("button", {
      name: "Leave Session",
    });
    fireEvent.click(leaveButton);

    expect(mockDelete).toHaveBeenCalledWith(
      `/session/${sessionWithParticipant.id}/participate/${regularUser.id}`,
      headers,
    );
  });

  it("should refresh session after leaving", async () => {
    renderSessionDetail(sessionWithParticipant);
    mockGet.mockResolvedValue({
      data: {
        ...sessionWithParticipant,
        users: [],
      },
    });

    const leaveButton = await screen.findByRole("button", {
      name: "Leave Session",
    });
    fireEvent.click(leaveButton);

    expect(
      await screen.findByRole("button", { name: "Join Session" }),
    ).toBeInTheDocument();
  });

  it("should display alert when leaving fails");
});
