import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import Register from "../../../pages/Register";
import userEvent from "@testing-library/user-event";

const renderRegister = () => {
  render(
    <MemoryRouter>
      <Register />
    </MemoryRouter>,
  );
};

const fillRegisterForm = async (
  user: ReturnType<typeof userEvent.setup>,
  options?: {
    firstName?: string;
    lastName?: string;
    email?: string;
    password?: string;
  },
) => {
  const values = {
    firstName: "Yennefer",
    lastName: "de Vengerberg",
    email: "yennefer@witcher.dev",
    password: "myPassword123!",
    ...options,
  };

  if (values.firstName) {
    await user.type(screen.getByLabelText("First Name"), values.firstName);
  }

  if (values.lastName) {
    await user.type(screen.getByLabelText("Last Name"), values.lastName);
  }
  if (values.email) {
    await user.type(screen.getByLabelText("Email"), values.email);
  }

  if (values.password) {
    await user.type(screen.getByLabelText("Password"), values.password);
  }
};

describe("Form", () => {
  it("should update the first name input value", async () => {
    const user = userEvent.setup();

    renderRegister();

    const firstNameInput = screen.getByLabelText("First Name");

    await user.type(firstNameInput, "Yennefer");

    expect(firstNameInput).toHaveValue("Yennefer");
  });

  it("should update the last name input value", async () => {
    const user = userEvent.setup();

    renderRegister();

    const lastNameInput = screen.getByLabelText("Last Name");

    await user.type(lastNameInput, "de Vengerberg");

    expect(lastNameInput).toHaveValue("de Vengerberg");
  });

  it("should update the email input value", async () => {
    const user = userEvent.setup();

    renderRegister();

    const emailInput = screen.getByLabelText("Email");

    await user.type(emailInput, "yennefer@witcher.dev");

    expect(emailInput).toHaveValue("yennefer@witcher.dev");
  });

  it("should update the password input value", async () => {
    const user = userEvent.setup();

    renderRegister();

    const passwordInput = screen.getByLabelText("Password");

    await user.type(passwordInput, "myPassword123!");

    expect(passwordInput).toHaveValue("myPassword123!");
  });

  it("should require a first name", async () => {
    const user = userEvent.setup();

    renderRegister();

    const firstNameInput = screen.getByLabelText("First Name");

    expect(firstNameInput).toBeRequired();

    await fillRegisterForm(user, { firstName: "" });

    expect(firstNameInput).toBeInvalid();
  });

  it("should require a last name", async () => {
    const user = userEvent.setup();

    renderRegister();

    const lastNameInput = screen.getByLabelText("Last Name");

    expect(lastNameInput).toBeRequired();

    await fillRegisterForm(user, { lastName: "" });

    expect(lastNameInput).toBeInvalid();
  });

  it("should require an email", async () => {
    const user = userEvent.setup();

    renderRegister();

    const emailInput = screen.getByLabelText("Email");

    expect(emailInput).toBeRequired();

    await fillRegisterForm(user, { email: "" });

    expect(emailInput).toBeInvalid();
  });

  it("should require a password", async () => {
    const user = userEvent.setup();

    renderRegister();

    const paswordInput = screen.getByLabelText("Password");

    expect(paswordInput).toBeRequired();

    await fillRegisterForm(user, { password: "" });

    expect(paswordInput).toBeInvalid();
  });

  it("should require a password of at least 8 characters", async () => {
    renderRegister();

    const passwordInput = screen.getByLabelText("Password");

    expect(passwordInput).toHaveAttribute("minLength", "8");
  });
});
