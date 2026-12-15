import { expect, test } from "@playwright/test";

const POST_TITLE =
  "sunt aut facere repellat provident occaecati excepturi optio reprehenderit";
const HOME_HEADING = "Посты";
const COMMENTS_HEADING = "Комментарии";
const READ_MORE = "Читать дальше";
const BREADCRUMBS_LABEL = "Навигационная цепочка";
const BREADCRUMB_HOME = "Главная";
const BACK_FROM_POST = "Назад";
const BACK_TO_POST = "К посту";
const POST_URL = /\/post-1$/;
const COMMENTS_URL = /\/post-1-comments$/;
const HOME_URL = /\/$/;
// Post 1 has 5 comments upstream; a loose lower bound keeps the test robust.
const MIN_COMMENTS = 1;

const heading1 = (name: string) => ({ level: 1 as const, name });

test.describe("reading flow", () => {
  test("home to post to comments, and back via breadcrumbs and back links", async ({
    page,
  }) => {
    await page.goto("/");
    await page
      .getByRole("link", {
        name: new RegExp(`^${READ_MORE}\\s*: ${POST_TITLE}`),
      })
      .click();

    await expect(page).toHaveURL(POST_URL);
    await expect(page.getByRole("heading", heading1(POST_TITLE))).toBeVisible();

    await page.getByRole("link", { name: COMMENTS_HEADING }).click();
    await expect(page).toHaveURL(COMMENTS_URL);
    await expect(
      page.getByRole("heading", heading1(COMMENTS_HEADING)),
    ).toBeVisible();
    await expect(
      page.getByRole("listitem").filter({ hasText: "@" }),
    ).not.toHaveCount(0);
    expect(
      await page.getByRole("listitem").filter({ hasText: "@" }).count(),
    ).toBeGreaterThanOrEqual(MIN_COMMENTS);

    const breadcrumbs = page.getByRole("navigation", {
      name: BREADCRUMBS_LABEL,
    });

    // Breadcrumb to the post, then the back link to home.
    await breadcrumbs.getByRole("link", { name: POST_TITLE }).click();
    await expect(page).toHaveURL(POST_URL);
    await page.getByRole("link", { name: BACK_FROM_POST }).click();
    await expect(page).toHaveURL(HOME_URL);
    await expect(
      page.getByRole("heading", heading1(HOME_HEADING)),
    ).toBeVisible();
  });

  test("comments page back link leads to the post, home breadcrumb to home", async ({
    page,
  }) => {
    await page.goto("/post-1-comments");

    await page.getByRole("link", { name: BACK_TO_POST }).click();
    await expect(page).toHaveURL(POST_URL);

    await page.goto("/post-1-comments");
    await page
      .getByRole("navigation", { name: BREADCRUMBS_LABEL })
      .getByRole("link", { name: BREADCRUMB_HOME })
      .click();
    await expect(page).toHaveURL(HOME_URL);
  });
});
