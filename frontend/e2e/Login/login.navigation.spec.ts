import { expect, test } from "../fixtures/coverage.fixture";

test.describe("Login - Navigation", () => {
  test("should redirect to Register page after clicking", async ({ page }) => {
    await page.goto("/login");

    await page.getByRole("link", { name: "Register here" }).click();

    await expect(page).toHaveURL("/register");
  });
});
