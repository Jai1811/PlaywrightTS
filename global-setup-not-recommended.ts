// import { chromium } from "playwright/test";
// //not the recommeded way by playwright since this does not appear in the reports
// async function globalSetup() { 
//     const browser = await chromium.launch();
//     const context = await browser.newContext();
//     const page = await context.newPage();
//     //Login
//     await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
//     await page.getByRole('textbox', { name: 'Username' }).click();
//     await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
//     await page.getByRole('textbox', { name: 'Password' }).click();
//     await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
//     await page.getByRole('button', { name: 'Login' }).click();
//     await page.context().storageState({ path: "./playwright/.auth/auth.json" });
// }

// export default globalSetup;