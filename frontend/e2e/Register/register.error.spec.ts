import { expect, test } from "../fixtures/coverage.fixture";

test.describe("Register - Error", () => {
  test("should display an error when email is already in use", async ({
    page,
  }) => {
    await page.goto("/register");

    await page.getByLabel("First Name").fill("Yennefer");
    await page.getByLabel("Last Name").fill("de Vengerberg");
    await page.getByLabel("Email").fill("user@test.com");
    await page.getByLabel("Password").fill("test!1234");
    await page.getByRole("button", { name: "Register" }).click();

    await expect(page.getByText("Email already exists")).toBeVisible();
  });

  test("should display an error when the API is unavailable", async ({
    page,
  }) => {
    await page.goto("/register");

    await page.route("**/api/auth/register", async (route) => {
      await route.abort("failed");
    });

    await page.getByLabel("First Name").fill("Yennefer");
    await page.getByLabel("Last Name").fill("de Vengerberg");
    await page.getByLabel("Email").fill("user@test.com");
    await page.getByLabel("Password").fill("test!1234");

    await page.getByRole("button", { name: "Register" }).click();

    await expect(page.getByText("Registration failed")).toBeVisible();
    await expect(page).toHaveURL("/register");
  });
});
