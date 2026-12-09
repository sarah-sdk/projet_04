import { expect, test } from "../fixtures/coverage.fixture";

test.describe("Login - Display", () => {
  test("should display the login form", async ({ page }) => {
    await page.goto("/login");

    await expect(page.getByLabel("Email")).toBeVisible();

    await expect(page.getByLabel("Password")).toBeVisible();

    await expect(page.getByRole("button", { name: "Login" })).toBeVisible();
  });

  test("should display the Register link", async ({ page }) => {
    await page.goto("/login");

    await expect(
      page.getByRole("link", { name: "Register here" }),
    ).toBeVisible();
  });
});
