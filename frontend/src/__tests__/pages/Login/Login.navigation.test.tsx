import { describe, expect, it } from "vitest";
import { fireEvent, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { authResponse, fillLoginForm, mockLogin } from "../../fixtures/mocks";
import { renderLogin } from "./helpers/renderLogin";

describe("Navigation", () => {
  it("should navigate to sessions after successful login", async () => {
    mockLogin.mockResolvedValue(authResponse);
    const user = userEvent.setup();

    renderLogin();
    await fillLoginForm(user);
    await user.click(screen.getByRole("button", { name: "Login" }));

    expect(
      await screen.findByRole("heading", { name: "Sessions" }),
    ).toBeInTheDocument();
  });

  it("should navigate to register when clicking the register link", async () => {
    renderLogin();

    const registerLink = await screen.findByRole("link", {
      name: "Register here",
    });
    fireEvent.click(registerLink);

    expect(
      await screen.findByRole("heading", { name: "Register" }),
    ).toBeInTheDocument();
  });
});
