import { expect, test } from "@playwright/test";

// test("login setup", async ({ page, testdata }) => {
    //login
    // await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    // await page.getByRole('textbox', { name: 'Username' }).fill(testdata.Username);
    // await page.getByRole('textbox', { name: 'Password' }).fill(testdata.Password);
    // await page.getByRole('button', { name: 'Login' }).click();
    // await page.waitForURL("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index")
    // await expect(await page.getByRole('link', { name: 'Dashboard' })).toBeVisible();
    // await page.context().storageState({ path: "./playwright/.auth/auth.json" });
// });

//data using json
// testdata.forEach((data) => {
//     test(`login setup for ${data.Username}` + Math.random(), async ({ page }) => {
//         //login
//         await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
//         await page.getByRole('textbox', { name: 'Username' }).fill(data.Username);
//         await page.getByRole('textbox', { name: 'Password' }).fill(data.Password);
//         await page.getByRole('button', { name: 'Login' }).click();
//         await page.waitForURL("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index")
//         await expect(await page.getByRole('link', { name: 'Dashboard' })).toBeVisible();
//         await page.context().storageState({ path: "./playwright/.auth/auth.json" });
//     });
// })

//data using fixture

// test("login setup", async ({ page, logindata }) => {
    //login
    // await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    // await page.getByRole('textbox', { name: 'Username' }).fill(logindata.Username);
    // await page.getByRole('textbox', { name: 'Password' }).fill(logindata.Password);
    // await page.getByRole('button', { name: 'Login' }).click();
    // await page.waitForURL("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index")
    // await expect(await page.getByRole('link', { name: 'Dashboard' })).toBeVisible();
    // await page.context().storageState({ path: "./playwright/.auth/auth.json" });
// });

