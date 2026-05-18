import { test } from "@playwright/test";

test("this is a test for mouse hover", async ({ page}) => { 
    await page.locator("").hover();
})