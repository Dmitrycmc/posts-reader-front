import { expect, test } from "@playwright/test";
import {
  ADDED_STATUS,
  BODY_LABEL,
  EMAIL_LABEL,
  NAME_LABEL,
  REQUIRED_ERROR,
  SUBMIT,
} from "./labels";

const POST_PATH = "/post-1-comments";
const OTHER_POST_PATH = "/post-2-comments";
const REQUIRED_FIELDS_COUNT = 3;

const NAME = "E2E Tester";
const EMAIL = "e2e@example.com";
const BODY = "Unique e2e comment body";

test.describe("comments", () => {
  test("empty submit shows errors under the fields", async ({ page }) => {
    await page.goto(POST_PATH);
    await page.getByRole("button", { name: SUBMIT }).click();

    await expect(page.getByText(REQUIRED_ERROR)).toHaveCount(
      REQUIRED_FIELDS_COUNT,
    );
    await expect(page.getByLabel(NAME_LABEL)).toHaveAttribute(
      "aria-invalid",
      "true",
    );
    await expect(page.getByLabel(NAME_LABEL)).toBeFocused();
  });

  test("a valid comment appears first, is announced, survives reload and stays on its post", async ({
    page,
  }) => {
    await page.goto(POST_PATH);
    await page.getByLabel(NAME_LABEL).fill(NAME);
    await page.getByLabel(EMAIL_LABEL).fill(EMAIL);
    await page.getByLabel(BODY_LABEL, { exact: true }).fill(BODY);
    await page.getByRole("button", { name: SUBMIT }).click();

    await expect(page.getByRole("status")).toHaveText(ADDED_STATUS);
    const items = page.getByRole("listitem").filter({ hasText: "@" });
    await expect(items.first()).toContainText(BODY);
    await expect(items.first()).toContainText(EMAIL);

    await page.reload();
    await expect(items.first()).toContainText(BODY);
    await expect(page.getByText(BODY)).toHaveCount(1);

    await page.goto(OTHER_POST_PATH);
    await expect(items.first()).toBeVisible();
    // Saved comments are read from localStorage after hydration. The form only
    // works with JavaScript, so a shown error proves the page is hydrated.
    await page.getByRole("button", { name: SUBMIT }).click();
    await expect(page.getByText(REQUIRED_ERROR).first()).toBeVisible();
    await expect(page.getByText(BODY)).toHaveCount(0);
  });
});
