import { expect, test } from "@playwright/test";

test.describe("public site", () => {
  test("homepage loads with the main headline", async ({ page }) => {
    await page.goto("/");

    await expect(page).toHaveTitle("Carvan Rugs & Jewelry");
    await expect(
      page.getByRole("heading", { level: 1, name: "Rugs and jewelry with a story" }),
    ).toBeVisible();
  });

  test("header menu opens the rugs page", async ({ page, isMobile }) => {
    test.skip(isMobile, "The desktop menu is hidden on phones");

    await page.goto("/");
    await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Rugs" }).click();

    await expect(page).toHaveURL(/\/rugs$/);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });

  test("mobile menu opens and closes", async ({ page, isMobile }) => {
    test.skip(!isMobile, "The mobile menu only exists on phones");

    await page.goto("/");
    const menuButton = page.getByRole("button", { name: /menu/i });

    await menuButton.click();
    await expect(menuButton).toHaveAttribute("aria-expanded", "true");

    await page.keyboard.press("Escape");
    await expect(menuButton).toHaveAttribute("aria-expanded", "false");
  });

  test("jewelry filter chips update the URL", async ({ page }) => {
    await page.goto("/jewelry");

    const chip = page
      .getByRole("navigation", { name: "Filter by type" })
      .getByRole("link", { name: "Loose stones" });
    await chip.click();

    await expect(page).toHaveURL(/kind=loose_stone/);
    await expect(chip).toHaveAttribute("aria-current", "page");
  });

  test("unknown pages show the branded 404", async ({ page }) => {
    const response = await page.goto("/this-page-does-not-exist");

    expect(response?.status()).toBe(404);
    await expect(page.getByRole("heading", { name: /couldn.t find that page/i })).toBeVisible();
  });

  test("an invalid rug id shows the 404 page", async ({ page }) => {
    await page.goto("/rugs/123");

    await expect(page.getByRole("heading", { name: /couldn.t find that page/i })).toBeVisible();
  });
});

test.describe("contact form", () => {
  test("asks for an email or phone number", async ({ page }) => {
    await page.goto("/visit");

    await page.getByLabel("Name").fill("Playwright Test");
    await page.getByLabel("Message").fill("This is an automated test. It is never sent.");
    await page.getByRole("button", { name: "Send message" }).click();

    await expect(
      page.getByText("Please add an email or a phone number so we can reply."),
    ).toBeVisible();
  });
});

test.describe("admin", () => {
  test("visitors are sent to the login page", async ({ page }) => {
    await page.goto("/admin");

    await expect(page).toHaveURL(/\/login/);
  });
});