import { expect, test } from "../fixtures/coverage.fixture";

test.describe("Register - Display", () => {
  test("should display the register form", async ({ page }) => {
    await page.goto("/register");

    await expect(page.getByLabel("First Name")).toBeVisible();

    await expect(page.getByLabel("Last Name")).toBeVisible();

    await expect(page.getByLabel("Email")).toBeVisible();

    await expect(page.getByLabel("Password")).toBeVisible();

    await expect(page.getByRole("button", { name: "Register" })).toBeVisible();
  });

  test("should display the Login link", async ({ page }) => {
    await page.goto("/register");

    await expect(page.getByRole("link", { name: "Login here" })).toBeVisible();
  });
});
