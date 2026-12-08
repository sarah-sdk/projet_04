import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import Login from "../../../pages/Login";

const renderLogin = () => {
  render(
    <MemoryRouter>
      <Login />
    </MemoryRouter>,
  );
};

describe("Form", () => {
  it("should update the email input value", async () => {
    const user = userEvent.setup();

    renderLogin();

    const emailInput = screen.getByLabelText("Email");

    await user.type(emailInput, "myemail@email.com");

    expect(emailInput).toHaveValue("myemail@email.com");
  });

  it("should update the password input value", async () => {
    const user = userEvent.setup();

    renderLogin();

    const passwordInput = screen.getByLabelText("Password");

    await user.type(passwordInput, "myPassword123!");

    expect(passwordInput).toHaveValue("myPassword123!");
  });

  it("should require an email", async () => {
    const user = userEvent.setup();

    renderLogin();

    const emailInput = screen.getByLabelText("Email");

    expect(emailInput).toBeRequired();

    await user.type(screen.getByLabelText("Password"), "myPassword123!");

    await user.click(screen.getByRole("button", { name: "Login" }));

    expect(emailInput).toBeInvalid();
  });

  (it("should require a password"),
    async () => {
      const user = userEvent.setup();

      renderLogin();

      const passwordInput = screen.getByLabelText("Password");

      expect(passwordInput).toBeRequired();

      await user.type(screen.getByLabelText("Email"), "myemail@email.com");

      await user.click(screen.getByRole("button", { name: "Login" }));

      expect(passwordInput).toBeInvalid();
    });
});
