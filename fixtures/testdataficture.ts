import { test as basetest } from "@playwright/test"

type MyDatafixture = {
    logindata: any
}

export const testData = basetest.extend<MyDatafixture>({
    logindata: {
        Uname: "admin",
        password: "admin123"
    }
});
