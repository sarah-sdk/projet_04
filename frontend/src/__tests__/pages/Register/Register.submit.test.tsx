import { describe, expect, it, vi } from "vitest";
import { authService } from "../../../services/auth.service";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Register from "../../../pages/Register";
import userEvent from "@testing-library/user-event";

vi.mock("../../../services/auth.service", () => ({
  authService: {
    register: vi.fn(),
  },
}));

const renderRegister = () => {
  render(
    <MemoryRouter>
      <Register />
    </MemoryRouter>,
  );
};

const formData = {
  firstName: "Yennefer",
  lastName: "de Vengerberg",
  email: "yennefer@witcher.dev",
  password: "myPassword123!",
};

const fillRegisterForm = async (user: ReturnType<typeof userEvent.setup>) => {
  await user.type(screen.getByLabelText("First Name"), formData.firstName);
  await user.type(screen.getByLabelText("Last Name"), formData.lastName);
  await user.type(screen.getByLabelText("Email"), formData.email);
  await user.type(screen.getByLabelText("Password"), formData.password);
};

describe("Submit", () => {
  it("should call the authServices.register with the form state", async () => {
    const user = userEvent.setup();

    renderRegister();

    await fillRegisterForm(user);

    const registerButton = screen.getByRole("button", { name: "Register" });

    await user.click(registerButton);

    expect(authService.register).toHaveBeenCalledWith(formData);
  });

  it("should display a loading state while registering");

  it("should disable the register button while loading");

  it("should display the default error message when registration fails");

  it("should display the API error message when registration fails");

  it("should reset the loading state after registration failure");
});
