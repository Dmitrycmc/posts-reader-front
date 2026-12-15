import { expect, test, type Locator, type Page } from "@playwright/test";
import {
  ADDED_STATUS,
  BODY_LABEL,
  BREADCRUMBS_LABEL,
  COMMENTS_LINK,
  EMAIL_LABEL,
  HOME_LINK,
  NAME_LABEL,
  REQUIRED_ERROR,
  SUBMIT,
  SWITCHER_LABEL,
} from "./labels";

const POST_PATH = "/post-1";
const COMMENTS_PATH = "/post-1-comments";
const POST_URL = /\/post-1$/;
const COMMENTS_URL = /\/post-1-comments$/;
const POST_TITLE =
  "sunt aut facere repellat provident occaecati excepturi optio reprehenderit";
// Pinned as literals: the accessibility snapshots must not follow the dictionary.
const SNAPSHOT_HOME_LINK = "На главную";
const SNAPSHOT_SWITCHER_LABEL = "Язык";
const SNAPSHOT_BREADCRUMBS_LABEL = "Навигационная цепочка";
const SNAPSHOT_BREADCRUMB_HOME = "Главная";
const RU = "RU";
const EN = "EN";
const NAME = "Keyboard Tester";
const EMAIL = "keyboard@example.com";
const BODY = "Keyboard only comment body";
const NO_RING = "none";
// Worst case is the comments page: the header home link and two language
// buttons, the back link, the breadcrumb links, then the three form fields and
// the submit button. The bound leaves margin and stays finite.
const MAX_TABS_TO_REACH = 15;
// The DOM text is lowercase; CSS `text-transform` shows the buttons uppercase.
const RU_NAME = "ru";
const EN_NAME = "en";

// Presses Tab until the target is focused; fails if it is not reached in time.
async function tabUntilFocused(page: Page, target: Locator) {
  for (let presses = 0; presses < MAX_TABS_TO_REACH; presses++) {
    await page.keyboard.press("Tab");
    if (
      await target.evaluate((element) => element === document.activeElement)
    ) {
      return;
    }
  }
  throw new Error(`Not focused after ${MAX_TABS_TO_REACH} Tab presses`);
}

// The form only works with JavaScript: a shown error proves the page is
// hydrated. The failed submit also leaves focus on the first field.
async function waitForHydratedForm(page: Page) {
  await page.getByRole("button", { name: SUBMIT }).click();
  await expect(page.getByText(REQUIRED_ERROR).first()).toBeVisible();
  await expect(page.getByLabel(NAME_LABEL)).toBeFocused();
}

test.describe("keyboard", () => {
  test("home to post to comments using only the keyboard", async ({ page }) => {
    await page.goto("/");
    const switcher = page.getByRole("group", { name: SWITCHER_LABEL });

    await page.keyboard.press("Tab");
    await expect(page.getByRole("link", { name: HOME_LINK })).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(switcher.getByRole("button", { name: RU })).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(switcher.getByRole("button", { name: EN })).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(
      page.getByRole("link", { name: POST_TITLE, exact: true }),
    ).toBeFocused();

    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(POST_URL);
    await expect(
      page.getByRole("heading", { level: 1, name: POST_TITLE }),
    ).toBeVisible();

    const commentsLink = page.getByRole("link", { name: COMMENTS_LINK });
    await tabUntilFocused(page, commentsLink);
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(COMMENTS_URL);
  });

  test("the comment form is filled and submitted from the keyboard, the new comment is announced and focused", async ({
    page,
  }) => {
    await page.goto(COMMENTS_PATH);
    await waitForHydratedForm(page);

    // The failed submit left focus on the name field.
    await page.keyboard.type(NAME);
    await page.keyboard.press("Tab");
    await page.keyboard.type(EMAIL);
    await page.keyboard.press("Tab");
    await expect(page.getByLabel(BODY_LABEL, { exact: true })).toBeFocused();
    await page.keyboard.type(BODY);
    // Enter in the textarea would add a line break: submit from the email field.
    await page.keyboard.press("Shift+Tab");
    await expect(page.getByLabel(EMAIL_LABEL)).toBeFocused();
    await page.keyboard.press("Enter");

    await expect(page.getByRole("status")).toHaveText(ADDED_STATUS);
    const newComment = page
      .getByRole("listitem")
      .filter({ hasText: "@" })
      .first();
    await expect(newComment).toContainText(BODY);
    // The focused element is the new comment's list item itself.
    await expect(newComment).toBeFocused();
  });

  test("Enter on the submit button of an empty form focuses the first invalid field", async ({
    page,
  }) => {
    await page.goto(COMMENTS_PATH);
    await waitForHydratedForm(page);

    // Move focus off the Name field with the keyboard: Name -> Email -> Comment
    // -> Submit, so the focus on Name after Enter is a real result.
    const submit = page.getByRole("button", { name: SUBMIT });
    await tabUntilFocused(page, submit);
    await page.keyboard.press("Enter");

    await expect(page.getByLabel(NAME_LABEL)).toBeFocused();
  });
});

test.describe("focus indicator", () => {
  test("the header home link shows an inset ring when focused with the keyboard", async ({
    page,
  }) => {
    await page.goto("/");
    const homeLink = page.getByRole("link", { name: HOME_LINK });
    await expect(homeLink).toHaveCSS("box-shadow", NO_RING);

    await page.keyboard.press("Tab");
    await expect(homeLink).toBeFocused();
    await expect(homeLink).not.toHaveCSS("box-shadow", NO_RING);
  });
});

test.describe("accessibility tree", () => {
  test("header and breadcrumbs of a post page", async ({ page }) => {
    await page.goto(POST_PATH);

    await expect(page.getByRole("banner")).toMatchAriaSnapshot(`
      - banner:
        - link "${SNAPSHOT_HOME_LINK}":
          - /url: /
        - group "${SNAPSHOT_SWITCHER_LABEL}":
          - button "${RU_NAME}"
          - button "${EN_NAME}"
    `);

    await expect(page.getByRole("navigation", { name: BREADCRUMBS_LABEL }))
      .toMatchAriaSnapshot(`
      - navigation "${SNAPSHOT_BREADCRUMBS_LABEL}":
        - list:
          - listitem:
            - link "${SNAPSHOT_BREADCRUMB_HOME}":
              - /url: /
          - listitem: ${POST_TITLE}
    `);

    // The accessibility snapshot does not expose aria-current, so pin it apart.
    await expect(
      page
        .getByRole("navigation", { name: BREADCRUMBS_LABEL })
        .getByText(POST_TITLE),
    ).toHaveAttribute("aria-current", "page");
    await expect(
      page.getByRole("group", { name: SWITCHER_LABEL }).getByRole("button", {
        name: RU,
      }),
    ).toHaveAttribute("aria-current", "true");
  });
});
