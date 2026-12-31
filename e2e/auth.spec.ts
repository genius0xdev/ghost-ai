import { expect, test } from "@playwright/test";

test.describe("unauthenticated auth redirects", () => {
  test("root redirects to sign-in", async ({ page }) => {
    await page.goto("/");

    await expect(page).toHaveURL(/\/sign-in(?:$|[?#])/);
  });

  test("editor redirects to sign-in and preserves the return URL", async ({
    page,
  }) => {
    await page.goto("/editor");

    await expect(page).toHaveURL(/\/sign-in(?:$|[?#])/);

    const url = new URL(page.url());
    expect(url.pathname).toBe("/sign-in");

    const redirectUrl = url.searchParams.get("redirect_url");
    expect(redirectUrl).toBeTruthy();

    const returnUrl = new URL(redirectUrl!, url);
    expect(returnUrl.pathname).toBe("/editor");
  });
});
