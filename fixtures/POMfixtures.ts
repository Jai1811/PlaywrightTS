import { test as baseTest } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage.js";

type LoginFixture = {
    loginPage: LoginPage
};

export const test = baseTest.extend<LoginFixture>({
    
    loginPage: async ({page},use) => {
        await use(new LoginPage(page));
        console.log("this is after fixture")
    }
}

)
