import { test } from "@playwright/test";

test("drag and drop test", async ({ page }) => {
    const sourceEle = page.locator("");
    const targetEle = page.locator("");

    sourceEle.dragTo(targetEle);

    sourceEle.dragTo(targetEle , {
        sourcePosition: { x: 0, y: 1 },
        targetPosition:{ x:0 , y:1 }
    })
    

});