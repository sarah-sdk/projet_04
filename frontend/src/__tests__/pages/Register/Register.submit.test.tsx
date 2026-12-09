import { describe, expect, it } from "vitest";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { mockRegister } from "../../fixtures/mocks";
import { fillRegisterForm, formData } from "./helpers/mocks";
import { renderRegister } from "./helpers/renderRegister";
import axios, { AxiosError, AxiosResponse } from "axios";

describe("Submit", () => {
  it("should call the authServices.register with the form state", async () => {
    const user = userEvent.setup();

    renderRegister();

    await fillRegisterForm(user);

    const registerButton = screen.getByRole("button", { name: "Register" });

    await user.click(registerButton);

    expect(mockRegister).toHaveBeenCalledWith(formData);
  });

  it("should display a loading state while registering");

  it("should disable the register button while loading");

  it("should display the default error message when registration fails", async () => {
    mockRegister.mockRejectedValue(new Error("Unexpected error"));

    const user = userEvent.setup();
    renderRegister();

    await fillRegisterForm(user);
    await user.click(screen.getByRole("button", { name: "Register" }));

    expect(await screen.findByText("Registration failed")).toBeInTheDocument();
  });

  it("should display the API error message when registration fails", async () => {
    const apiError = new AxiosError("Request failed");
    apiError.response = {
      data: { message: "Invalid credentials" },
      status: 401,
      statusText: "Unauthorized",
      headers: {},
      config: { headers: new axios.AxiosHeaders() },
    } as AxiosResponse;

    mockRegister.mockRejectedValue(apiError);
    renderRegister();

    const user = userEvent.setup();

    await fillRegisterForm(user);
    await user.click(screen.getByRole("button", { name: "Register" }));

    expect(await screen.findByText("Invalid credentials")).toBeInTheDocument();
  });

  it("should reset the loading state after registration failure");
});
