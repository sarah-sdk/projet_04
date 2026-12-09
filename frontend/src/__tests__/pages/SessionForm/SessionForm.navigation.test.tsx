import { describe, expect, it } from "vitest";
import { renderSessionForm } from "./helpers/renderSessionForm";
import { geralt } from "../../fixtures/users";
import { fireEvent, screen } from "@testing-library/react";

describe("Navigation", () => {
  it("should redirect non-admin user to sessions", async () => {
    renderSessionForm("create", geralt);

    expect(
      await screen.findByRole("heading", { name: "Sessions" }),
    ).toBeInTheDocument();
  });

  it("should not redirect admin user");

  it("should navigate to sessions when clicking Cancel", async () => {
    renderSessionForm("create");

    const cancelButton = await screen.findByRole("button", { name: "Cancel" });
    fireEvent.click(cancelButton);

    expect(
      await screen.findByRole("heading", { name: "Sessions" }),
    ).toBeInTheDocument();
  });
});
