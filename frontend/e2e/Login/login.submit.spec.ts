import { expect, test } from "../fixtures/coverage.fixture";

test.describe("Login - Submit", () => {
  test("should login successfully", async ({ page }) => {
    await page.goto("/login");

    const emailInput = page.getByLabel("Email");
    await emailInput.fill("user@test.com");

    const passwordInput = page.getByLabel("Password");
    await passwordInput.fill("test!1234");

    const loginButton = page.getByRole("button", { name: "Login" });
    await loginButton.click();

    await expect(page).toHaveURL("/sessions");
  });

  test("should prevent multiple submissions while loading", async ({
    page,
  }) => {
    let requestCount = 0;

    await page.route("**/api/auth/login", async (route) => {
      requestCount++;
      await new Promise((resolve) => setTimeout(resolve, 2000));
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          token: "fake-token",
          user: {
            id: 1,
            email: "user@test.com",
          },
        }),
      });
    });

    await page.goto("/login");

    await page.getByLabel("Email").fill("user@test.com");
    await page.getByLabel("Password").fill("test!1234");

    const loginButton = page.getByRole("button", { name: "Login" });

    await loginButton.click();

    const loadingButton = page.getByRole("button", { name: "Loading..." });

    await expect(loadingButton).toBeDisabled();

    await loadingButton.click({ force: true }).catch(() => {});

    expect(requestCount).toBe(1);
  });
});
