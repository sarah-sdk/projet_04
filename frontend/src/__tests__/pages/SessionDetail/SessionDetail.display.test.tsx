import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderSessionDetail } from "./helpers/renderSessionDetail";
import { sessionWithoutParticipants } from "../../fixtures/sessionDetail";

describe("Display", () => {
  it("should display session name", async () => {
    renderSessionDetail(sessionWithoutParticipants);
    expect(
      await screen.findByRole("heading", {
        name: sessionWithoutParticipants.name,
      }),
    ).toBeInTheDocument();
  });

  it("should display session description", async () => {
    renderSessionDetail(sessionWithoutParticipants);
    expect(
      await screen.findByText(sessionWithoutParticipants.description),
    ).toBeInTheDocument();
  });

  it("should display session not found when session is null", async () => {
    renderSessionDetail(null);

    expect(await screen.findByText("Session not found")).toBeInTheDocument();
  });
});
