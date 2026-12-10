import { expect, test } from "../fixtures/coverage.fixture";

test.describe("Register - Submit", () => {
  test("should register successfully", async ({ page }) => {
    const uniqueEmail = `yennefer-${Date.now()}-${Math.random().toString(36).slice(2, 8)}@witcher.dev`;

    await page.goto("/register");

    await page.getByLabel("First Name").fill("Yennefer");
    await page.getByLabel("Last Name").fill("de Vengerberg");
    await page.getByLabel("Email").fill(uniqueEmail);
    await page.getByLabel("Password").fill("test!1234");
    await page.getByRole("button", { name: "Register" }).click();

    await expect(page).toHaveURL("/sessions");
  });

  test("should prevent multiple submissions while loading", async ({
    page,
  }) => {
    let requestCount = 0;

    await page.route("**/api/auth/register", async (route) => {
      requestCount++;
      await new Promise((resolve) => setTimeout(resolve, 2000));
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          token: "fake-token",
          user: {
            id: 1,
            email: "yennefer@witcher.dev",
          },
        }),
      });
    });

    await page.goto("/register");

    await page.getByLabel("First Name").fill("Yennefer");
    await page.getByLabel("Last Name").fill("de Vengerberg");
    await page.getByLabel("Email").fill("yennefer@witcher.dev");
    await page.getByLabel("Password").fill("test!1234");

    await page.getByRole("button", { name: "Register" }).click();

    const registeringButton = page.getByRole("button", {
      name: "Registering...",
    });

    await expect(registeringButton).toBeDisabled();

    await registeringButton.click({ force: true }).catch(() => {});

    expect(requestCount).toBe(1);
  });
});
