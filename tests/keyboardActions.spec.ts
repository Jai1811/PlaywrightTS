import {test} from "@playwright/test";

test("this is a test", async ({page }) => {
    await page.goto("");
    await page.locator("").press('backspace');
    await page.locator("").press('Meta+A');
    await page.locator("").press('ArrowDown');

    await page.keyboard.press("F1");// discouraged to used since it do not focus on the element
    //NOTE In most cases, you should use locator.press(key[, options]) instead.


})