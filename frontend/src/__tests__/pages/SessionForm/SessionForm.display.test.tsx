import { describe, expect, it } from "vitest";
import { renderSessionForm } from "./helpers/renderSessionForm";
import { screen } from "@testing-library/react";

describe("Display", () => {
  it("should display Create New Session title in create mode", async () => {
    renderSessionForm("create");

    expect(
      await screen.findByRole("heading", { name: "Create New Session" }),
    ).toBeInTheDocument();
  });

  it("should display Edit Session title in edit mode", async () => {
    renderSessionForm("edit");

    expect(await screen.findByRole("heading", { name: "Edit Session" }));
  });

  it("should display all form fields");

  it("should display all teachers in the teacher select");

  it("should display Create Session button in create mode");

  it("should display Update Session button in edit mode");

  it("should display Cancel button");
});
