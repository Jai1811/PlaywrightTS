import { test } from "@playwright/test";

//npx playwright test tags.spec.ts--grep @api
//npx playwright test tags.spec.ts--grep-invert=@api
test.describe("Description", {tag:"@sanity"},() => {
    test(" something @smoke", () => {
        console.log("this is a smoke test");

    });

    test(" something @API", () => {
        console.log("this is a API");

    });

    test(" something", { tag: "@smoke" }, () => {
        console.log("this is a smoke");

    });

    test(" something new", { tag: ["@smoke", "@system"] }, () => {
        console.log("this is a smoke and system");

    });
});