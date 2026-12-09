import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { renderLogin } from "./helpers/renderLogin";

describe("Display", () => {
  it("should display the login page title", async () => {
    renderLogin();

    expect(
      await screen.findByRole("heading", { name: "Login to Yoga Studio" }),
    ).toBeInTheDocument();
  });

  it("should dispaly the email input", async () => {
    renderLogin();

    expect(await screen.findByLabelText("Email")).toBeInTheDocument();
  });

  it("should display the password input", async () => {
    renderLogin();

    expect(await screen.findByLabelText("Password")).toBeInTheDocument();
  });

  it("should display the login button", async () => {
    renderLogin();

    expect(
      await screen.findByRole("button", { name: "Login" }),
    ).toBeInTheDocument();
  });

  it("should display the register link", async () => {
    renderLogin();

    expect(
      await screen.findByRole("link", { name: "Register here" }),
    ).toBeInTheDocument();
  });

  it("should not display an error message initially");
});
