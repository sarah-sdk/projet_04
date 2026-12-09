import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import Register from "../../../pages/Register";

const renderRegister = () => {
  render(
    <MemoryRouter>
      <Register />
    </MemoryRouter>,
  );
};

describe("Display", () => {
  it("should display the register page title", async () => {
    renderRegister();

    expect(
      await screen.findByRole("heading", { name: "Register for Yoga Studio" }),
    ).toBeInTheDocument();
  });

  it("should display the first name input", async () => {
    renderRegister();

    expect(await screen.findByLabelText("First Name")).toBeInTheDocument();
  });

  it("should display the last name input", async () => {
    renderRegister();

    expect(await screen.findByLabelText("Last Name")).toBeInTheDocument();
  });

  it("should display the email input", async () => {
    renderRegister();

    expect(await screen.findByLabelText("Email")).toBeInTheDocument();
  });

  it("should display the password input", async () => {
    renderRegister();

    expect(await screen.findByLabelText("Password")).toBeInTheDocument();
  });

  it("should display the register button", async () => {
    renderRegister();

    expect(
      await screen.findByRole("button", { name: "Register" }),
    ).toBeInTheDocument();
  });

  it("should display the login link", async () => {
    renderRegister();

    expect(
      await screen.findByRole("link", { name: "Login here" }),
    ).toBeInTheDocument();
  });

  it("should not display an error message initially");
});
