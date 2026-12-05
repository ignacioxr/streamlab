import { expect, test } from "@playwright/test";

test.describe("browse page", () => {
  test("shows a grid of live channels", async ({ page }) => {
    await page.goto("/");

    await expect(page.getByRole("heading", { level: 1, name: "Live channels"})).toBeVisible();
    await expect(page.getByRole("article")).toHaveCount(24);
  });

  test("filters channels by category", async ({ page }) => {
    await page.goto("/");

    const filters = page.getByRole("navigation", { name: "Filter by category" });
    await filters.getByRole("link", { name: "Music" }).click();

    await expect(page).toHaveURL(/\?category=music$/);
    await expect(filters.getByRole("link", { name: "Music" })).toHaveAttribute("aria-current", "page");

    const cards = page.getByRole("article");
    await expect(cards.first()).toBeVisible();

    for(const card of await cards.all()) {
      await expect(card).toContainText("Music");
    }
  });

  test("links each card to its channel page", async ({ page }) => {
    await page.goto("/");

    const firstCardLink = page.getByRole("article").first().getByRole("link");
    await expect(firstCardLink).toHaveAttribute("href", /^\/channels\/[a-z0-9-]+$/);
  })
})