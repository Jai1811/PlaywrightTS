import { test } from "@playwright/test"

test("Handle Mutiple Env", async ({ page }) => {
    console.log(process.env.URL);


});