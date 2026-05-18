import { test } from "@playwright/test";

test("upload single/multiple file", async ({ page}) => {
    page.locator("").setInputFiles("path of file");//NOTE this will work with <input tag>
    page.locator("").setInputFiles(["path 1", "path 2", "path 3"]);
    page.locator("").setInputFiles([]);//remove the uploaded files from the element

    //when input html element is not present on dom and when there is a popup
    const eventPromise = page.waitForEvent('filechooser');
    await page.locator("").click();
    const fileChooserResolved = await eventPromise;
    await fileChooserResolved.setFiles("path");
    await fileChooserResolved.setFiles(["path","Path2"]);
    });
