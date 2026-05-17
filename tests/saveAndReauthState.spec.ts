import { expect, test } from '@playwright/test';

//reset a test auth to not use the saved auth state
test.use({ storageState: { cookies: [], origins: [] } })

test('login to orange HRM', async ({ page, context }) => {
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');
    await page.getByRole('link', { name: 'Admin' }).click();
    expect(page.locator('div.oxd-topbar-header-title')).toHaveText("AdminUser Management");
});

//for a particular test avoid using save auth state
//await context.clearCookies(); in a test on the first line of the annonymous method