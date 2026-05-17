import { test } from "@playwright/test";

test("this is a test to verify double click", async ({ page }) => {
    // await page.goto("")
    await page.waitForTimeout(3000);
    await page.locator("").click();
    await page.locator("").dblclick();
    await page.locator("").click({ button: 'right' });
    await page.locator("").dispatchEvent('click');//programatic click
});
