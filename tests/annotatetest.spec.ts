import { test } from "@playwright/test";

test("Annotate", {
    annotation: {
        type: "Jira Feature 1",
        description: "https://vj98.atlassian.net/browse/SCRUM-1"
        
    }
}, async ({ page }) => {
    console.log("using annotation to add more details to the test");
});
test("Annotate array", {
    annotation: [{
        type: "Jira Feature 1",
        description: "https://vj98.atlassian.net/browse/SCRUM-1"

    },
    {
        type: "verify something",
        description:"https://vj98.atlassian.net/browse/SCRUM-1"
        
        }],
    tag:"@UI"
}, async ({ page }) => {
    console.log("using annotation to add more details to the test");
});
test.skip("Annotate to skip", {
    annotation: {
        type: "requirement change",
        description: "https://vj98.atlassian.net/browse/SCRUM-1"

    }
}, async ({ page }) => {
    console.log("using annotation to add more details to the test");
});