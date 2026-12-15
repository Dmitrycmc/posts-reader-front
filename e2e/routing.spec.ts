import { expect, test } from "@playwright/test";

const POST_ID = 1;
const POST_TITLE =
  "sunt aut facere repellat provident occaecati excepturi optio reprehenderit";
const HOME_HEADING = "Посты";
const COMMENTS_HEADING = "Комментарии";
const HTTP_OK = 200;
const HTTP_NOT_FOUND = 404;

const NOT_FOUND_PATHS = [
  `/posts/${POST_ID}`,
  "/post-101",
  "/post-007",
  "/post-abc",
];

test.describe("routing", () => {
  test("home page answers 200 and shows the posts heading", async ({
    page,
  }) => {
    const response = await page.goto("/");

    expect(response?.status()).toBe(HTTP_OK);
    await expect(
      page.getByRole("heading", { level: 1, name: HOME_HEADING }),
    ).toBeVisible();
  });

  test("post page answers 200 and shows the post title", async ({ page }) => {
    const response = await page.goto(`/post-${POST_ID}`);

    expect(response?.status()).toBe(HTTP_OK);
    await expect(
      page.getByRole("heading", { level: 1, name: POST_TITLE }),
    ).toBeVisible();
  });

  test("comments page answers 200 and shows the comments heading", async ({
    page,
  }) => {
    const response = await page.goto(`/post-${POST_ID}-comments`);

    expect(response?.status()).toBe(HTTP_OK);
    await expect(
      page.getByRole("heading", { level: 1, name: COMMENTS_HEADING }),
    ).toBeVisible();
  });

  for (const path of NOT_FOUND_PATHS) {
    test(`${path} answers 404`, async ({ page }) => {
      const response = await page.goto(path);

      expect(response?.status()).toBe(HTTP_NOT_FOUND);
    });
  }
});
