import { test, type Frame } from "@playwright/test";

test("hanfdle frame with name", async ({ page }) => {

    const Yframe = await page.frame("name of frame");
    await Yframe?.locator("");

    
    // const frameArray: Frame[] = await  page.frmes();
});

test("frame with url", async ({ page }) => {
    await page.frame({ url: "" });
})

test("handle iframe with framelocator", async ({ page }) => {
    await page.frameLocator("").getByTestId("");
})

