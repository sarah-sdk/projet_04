import { expect, test } from "../fixtures/coverage.fixture";

test.describe("Register - Navigation", () => {
  test("should redirect to Login page after clicking", async ({ page }) => {
    await page.goto("/register");

    await page.getByRole("link", { name: "Login here" }).click();

    await expect(page).toHaveURL("/login");
  });
});
