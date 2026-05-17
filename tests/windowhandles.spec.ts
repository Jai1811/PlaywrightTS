import { test } from "@playwright/test";


test('handle window', async ({context}) => {
    const page = await context.newPage();
    await page.goto("");
    const pagePromise =  await context.waitForEvent('page');//before we open the new page wait for an event of page to resolve
    await page.locator("").click;//this opens in new page
    const newPage = await pagePromise;//promise is resolved with new page object
    newPage.waitForLoadState();
    await newPage.locator("").click();
    
});