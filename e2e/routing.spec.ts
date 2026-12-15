import { expect, test } from "@playwright/test";

const POST_ID = 1;
const HTTP_NOT_FOUND = 404;

const NOT_FOUND_PATHS = [
  `/posts/${POST_ID}`,
  "/post-101",
  "/post-007",
  "/post-abc",
];

test.describe("routing", () => {
  for (const path of NOT_FOUND_PATHS) {
    test(`${path} answers 404`, async ({ page }) => {
      const response = await page.goto(path);

      expect(response?.status()).toBe(HTTP_NOT_FOUND);
    });
  }
});
