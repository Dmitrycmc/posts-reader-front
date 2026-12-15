import { expect, test } from "@playwright/test";

const SWITCHER_LABEL = "Язык";
const EN = "EN";
const RU = "RU";
const EN_HEADING = "Posts";
const RU_HEADING = "Посты";
const EN_READ_MORE = /^Read more/;

test.describe("locale", () => {
  test("EN switches the interface to English and the choice survives reload", async ({
    page,
  }) => {
    await page.goto("/");
    const group = page.getByRole("group", { name: SWITCHER_LABEL });
    await expect(group.getByRole("button", { name: RU })).toHaveAttribute(
      "aria-current",
      "true",
    );

    await group.getByRole("button", { name: EN }).click();

    await expect(
      page.getByRole("heading", { level: 1, name: EN_HEADING }),
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: EN_READ_MORE }).first(),
    ).toBeVisible();
    const enGroup = page.getByRole("group", { name: "Language" });
    await expect(enGroup.getByRole("button", { name: EN })).toHaveAttribute(
      "aria-current",
      "true",
    );
    await expect(enGroup.getByRole("button", { name: RU })).not.toHaveAttribute(
      "aria-current",
      "true",
    );

    await page.reload();
    await expect(
      page.getByRole("heading", { level: 1, name: EN_HEADING }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { level: 1, name: RU_HEADING }),
    ).toHaveCount(0);
  });
});
