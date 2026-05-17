import { expect, test } from "@playwright/test";
test("handle radio button",async ({page})=>{
const checkBox = await page.locator("");
await checkBox.check();
await expect(checkBox).toBeChecked();
await checkBox.uncheck();
await expect(checkBox).not.toBeChecked();
})
