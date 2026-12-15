import { expect, test } from "@playwright/test";

const READ_MORE_LINK = /^Читать дальше/;
const SHOW_MORE = "Показать ещё";
const PAGE_SIZE = 12;
const TOTAL_POSTS = 100;
// Upstream has 100 posts: 9 pages of 12 cover them; one spare click of slack.
const MAX_CLICKS = Math.ceil(TOTAL_POSTS / PAGE_SIZE) + 1;

test.describe("show more", () => {
  test("loads posts page by page until the button disappears", async ({
    page,
  }) => {
    // About 8 sequential Server Actions hit the real upstream API.
    test.slow();
    await page.goto("/");
    const cards = page.getByRole("link", { name: READ_MORE_LINK });
    const showMore = page.getByRole("button", { name: SHOW_MORE });

    await expect(cards).toHaveCount(PAGE_SIZE);

    await showMore.click();
    await expect(cards).toHaveCount(PAGE_SIZE * 2);

    for (let clicks = 2; clicks < MAX_CLICKS; clicks++) {
      if ((await showMore.count()) === 0) {
        break;
      }
      const before = await cards.count();
      await showMore.click();
      await expect(cards).not.toHaveCount(before);
      // Wait for the pending state to end before checking the button again.
      await expect(page.getByRole("button", { name: "Загрузка…" })).toHaveCount(
        0,
      );
    }

    await expect(showMore).toHaveCount(0);
    await expect(cards).toHaveCount(TOTAL_POSTS);
  });
});
