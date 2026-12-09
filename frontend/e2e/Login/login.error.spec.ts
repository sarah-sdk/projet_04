import { expect, test } from "../fixtures/coverage.fixture";

test.describe("Login - Error", () => {
  test("should display an error when credentials are invalid", async ({
    page,
  }) => {
    await page.goto("/login");

    const emailInput = page.getByLabel("Email");
    await emailInput.fill("user@test.com");

    const passwordInput = page.getByLabel("Password");
    await passwordInput.fill("wrongPassword");

    const loginButton = page.getByRole("button", { name: "Login" });
    await loginButton.click();

    await expect(page.getByText("Invalid credentials")).toBeVisible();
  });

  test("should display an error when the API is unavailable", async ({
    page,
  }) => {
    await page.goto("/login");

    await page.route("**/api/auth/login", async (route) => {
      await route.abort("failed");
    });

    await page.getByLabel("Email").fill("user@test.com");
    await page.getByLabel("Password").fill("test!1234");

    await page.getByRole("button", { name: "Login" }).click();

    await expect(page.getByText("Login failed")).toBeVisible();
    await expect(page).toHaveURL("/login");
  });
});
