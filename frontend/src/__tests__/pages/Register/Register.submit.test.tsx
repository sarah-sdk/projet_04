import { describe, expect, it, vi } from "vitest";
import { authService } from "../../../services/auth.service";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { fillRegisterForm, formData } from "./helpers/mocks";
import { renderRegister } from "./helpers/renderRegister";

vi.mock("../../../services/auth.service", () => ({
  authService: {
    register: vi.fn(),
  },
}));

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
