import axios, { AxiosError, AxiosResponse } from "axios";
import { describe, expect, it } from "vitest";
import { fillLoginForm, mockLogin } from "../../fixtures/mocks";
import userEvent from "@testing-library/user-event";
import { renderLogin } from "./helpers/renderLogin";
import { screen } from "@testing-library/react";

describe("Submit", () => {
  it("should call authService.login with email and password");

  it("should display a loading state while logging in");

  it("should disable the login button while loading");

  it("should display the default error message when login fails", async () => {
    mockLogin.mockRejectedValue(new Error("Unexpected error"));

    const user = userEvent.setup();
    renderLogin();

    await fillLoginForm(user);
    await user.click(screen.getByRole("button", { name: "Login" }));

    expect(await screen.findByText("Login failed")).toBeInTheDocument();
  });

  it("should display the API error message when login fails", async () => {
    const apiError = new AxiosError("Request failed");
    apiError.response = {
      data: { message: "Invalid credentials" },
      status: 401,
      statusText: "Unauthorized",
      headers: {},
      config: { headers: new axios.AxiosHeaders() },
    } as AxiosResponse;

    mockLogin.mockRejectedValue(apiError);

    const user = userEvent.setup();
    renderLogin();

    await fillLoginForm(user);
    await user.click(screen.getByRole("button", { name: "Login" }));

    expect(await screen.findByText("Invalid credentials")).toBeInTheDocument();
  });

  it("should reset the loading state after login failure");
});
