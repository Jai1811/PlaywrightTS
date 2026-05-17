import { expect, test } from "@playwright/test";

test("handle radio button",async ({page})=>{
const radioBtn = await page.locator("");
await radioBtn.check();
await expect(radioBtn).toBeChecked();
})