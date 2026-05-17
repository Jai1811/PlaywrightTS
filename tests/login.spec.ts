import {test} from "../fixtures/POMfixtures.js"

test.describe("login test", () => {
    test.beforeEach(async ({ loginPage }) => {
        await loginPage.openApplication("https://www.playwright.com");
    });
    test("login", async ({ loginPage }) => {
        await loginPage.login("", "");
    });
});
