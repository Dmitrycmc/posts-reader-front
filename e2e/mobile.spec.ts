import { expect, test, type Locator, type Page } from "@playwright/test";

const POST_PATH = "/post-1";
const COMMENTS_PATH = "/post-1-comments";
const HOME_PATH = "/";
const HOME_LINK = "На главную";
const COMMENTS_LINK = "Комментарии";
const SUBMIT = "Отправить";
const BACK_TO_HOME = "Назад";
const BACK_TO_POST = "К посту";

const MOBILE_VIEWPORT = { width: 375, height: 812 };
const DESKTOP_VIEWPORT = { width: 1280, height: 800 };
const MIN_TOUCH_TARGET = 44;
// Sub-pixel layout can differ from the padding arithmetic by a rounding step.
const MAX_ROUNDING_PX = 1;
const HEADER_TOP = 0;
const NOT_SCROLLED = 0;

async function boundingBoxOf(locator: Locator) {
  const box = await locator.boundingBox();
  if (!box) throw new Error("Element has no bounding box");
  return box;
}

// Width of the `<main>` box without its horizontal padding.
async function contentWidth(page: Page) {
  const main = page.getByRole("main");
  const { width } = await boundingBoxOf(main);
  const padding = await main.evaluate((element) => {
    const style = getComputedStyle(element);
    return parseFloat(style.paddingLeft) + parseFloat(style.paddingRight);
  });
  return width - padding;
}

async function hasHorizontalScroll(page: Page) {
  return page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth,
  );
}

async function expectHeaderPinnedToTop(page: Page) {
  const banner = page.getByRole("banner");
  await expect(banner).toBeVisible();
  expect((await boundingBoxOf(banner)).y).toBe(HEADER_TOP);

  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await expect
    .poll(() => page.evaluate(() => window.scrollY))
    .toBeGreaterThan(NOT_SCROLLED);

  await expect(banner).toBeVisible();
  expect((await boundingBoxOf(banner)).y).toBe(HEADER_TOP);
}

test.describe("mobile layout", () => {
  test.use({ viewport: MOBILE_VIEWPORT });

  test("the header home link is an icon of touch size and the page does not scroll sideways", async ({
    page,
  }) => {
    await page.goto(POST_PATH);
    const banner = page.getByRole("banner");
    const homeLink = banner.getByRole("link", { name: HOME_LINK });

    await expect(homeLink).toBeVisible();
    const homeText = homeLink.getByText(HOME_LINK);
    await expect(homeText).toHaveCount(1);
    await expect(homeText).toBeHidden();
    await expect(homeLink.locator("svg")).toBeVisible();

    const box = await boundingBoxOf(homeLink);
    expect(box.width).toBeGreaterThanOrEqual(MIN_TOUCH_TARGET);
    expect(box.height).toBeGreaterThanOrEqual(MIN_TOUCH_TARGET);

    expect(await hasHorizontalScroll(page)).toBe(false);
  });

  test("the comments link and the submit button are as wide as the content", async ({
    page,
  }) => {
    await page.goto(POST_PATH);
    const commentsLink = page.getByRole("link", { name: COMMENTS_LINK });
    await expect(commentsLink).toBeVisible();
    const linkWidth = (await boundingBoxOf(commentsLink)).width;
    expect(
      Math.abs(linkWidth - (await contentWidth(page))),
    ).toBeLessThanOrEqual(MAX_ROUNDING_PX);

    await page.goto(COMMENTS_PATH);
    const submit = page.getByRole("button", { name: SUBMIT });
    await expect(submit).toBeVisible();
    // The button is compared with its form because the form is inside a padded
    // Card. The fieldset is a flex column, so this pins "no self-start on
    // mobile" rather than the `w-full` class itself.
    const submitWidth = (await boundingBoxOf(submit)).width;
    const formWidth = (
      await boundingBoxOf(page.locator("form").filter({ has: submit }))
    ).width;
    expect(Math.abs(submitWidth - formWidth)).toBeLessThanOrEqual(
      MAX_ROUNDING_PX,
    );
  });

  test("the back link is hidden", async ({ page }) => {
    await page.goto(POST_PATH);
    await expect(page.getByRole("main")).toBeVisible();
    const backToHome = page.getByRole("link", {
      name: BACK_TO_HOME,
      includeHidden: true,
    });
    await expect(backToHome).toHaveCount(1);
    await expect(backToHome).toBeHidden();

    await page.goto(COMMENTS_PATH);
    await expect(page.getByRole("main")).toBeVisible();
    const backToPost = page.getByRole("link", {
      name: BACK_TO_POST,
      includeHidden: true,
    });
    await expect(backToPost).toHaveCount(1);
    await expect(backToPost).toBeHidden();
  });

  test("the header stays at the top of the viewport after scrolling", async ({
    page,
  }) => {
    await page.goto(HOME_PATH);
    await expectHeaderPinnedToTop(page);
  });
});

test.describe("desktop layout", () => {
  test.use({ viewport: DESKTOP_VIEWPORT });

  test("the home link shows its text instead of the icon and the page does not scroll sideways", async ({
    page,
  }) => {
    await page.goto(POST_PATH);
    const homeLink = page.getByRole("banner").getByRole("link", {
      name: HOME_LINK,
    });

    await expect(homeLink.getByText(HOME_LINK)).toBeVisible();
    const homeIcon = homeLink.locator("svg");
    await expect(homeIcon).toHaveCount(1);
    await expect(homeIcon).toBeHidden();
    expect(await hasHorizontalScroll(page)).toBe(false);
  });

  test("the comments link is narrower than the content", async ({ page }) => {
    await page.goto(POST_PATH);
    const commentsLink = page.getByRole("link", { name: COMMENTS_LINK });
    await expect(commentsLink).toBeVisible();

    expect((await boundingBoxOf(commentsLink)).width).toBeLessThan(
      (await contentWidth(page)) - MAX_ROUNDING_PX,
    );
  });

  test("the back link is visible", async ({ page }) => {
    await page.goto(POST_PATH);
    await expect(page.getByRole("link", { name: BACK_TO_HOME })).toBeVisible();

    await page.goto(COMMENTS_PATH);
    await expect(page.getByRole("link", { name: BACK_TO_POST })).toBeVisible();
  });

  test("the header stays at the top of the viewport after scrolling", async ({
    page,
  }) => {
    await page.goto(HOME_PATH);
    await expectHeaderPinnedToTop(page);
  });
});
