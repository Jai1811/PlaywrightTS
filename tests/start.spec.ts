import { test } from "@playwright/test";

test("start test", async ({page, context, browser, browserName, request}) =>{
    
    // const browser = await chromium.launch();
    // const context = await browser.newContext();
    // const page = await context.newPage(); //playwright provides with page fixtures we can use this
    await page.goto('https://playwright.dev/');
   
    //getByMethod
    await page.getByRole('link', { name: 'Docs' }).click();
    await page.getByRole('link', { name: 'Generating tests' }).click();
    await page.getByText('Generating testsIntroduction').click();
    // await page.getByLabel("");
    // await page.getByPlaceholder("");
    // await page.getByTestId("");
    // await page.getByAltText("");

    //Locator Strategy 
    // await page.locator("").click();
    // await page.locator("",{has: page.locator("")});
    // await page.locator("",{hasNot:page.locator("")});
    // await page.locator("",{hasNotText: "sads"});
    // await page.locator("").nth(2);
    // await page.locator("").last();
    // await page.locator("").first();
    // await page.frameLocator("").getByAltText("");

    //assertions -> auto retry assertion(async) and non auto()// playwright tells to use auto retry assertions
    //auto retry assertions
    // await expect(page.locator("")).toBeChecked();
    // await expect(page.locator("")).toBeDisabled();
    // await expect(page).toHaveTitle("");
    //await expect(page.locator("")).toHaveAttribute("");
    
    //no retry assertions
    // expect(1).toBe(3);//this will fail

    //Asymeteric assertions
    //expect.any();
    //expect.arrayOf();
    //expect.stringMatching();
   
    //negation Matcher
    //expect("").not.toEqual("");
    // await expect(page.locator("")).not.toContainText("");

    //soft assertions
    // await expect.soft(page.getByTestId('')).toHaveText('');
    //await expect(page.getByText(''),'This is the custom message').toBeVisible();//this message will be shown in reporters 
    
    // const slowExpect = expect.configure({timeout:1000})
    // await slowExpect(page.locator("")).toBeDisabled()

// await expect.poll(async () => {
//   const response = await page.request.get('https://api.example.com');
//   return response.status();
// }, {
//   // Custom expect message for reporting, optional.
//   message: 'make sure API eventually succeeds',
//   // Poll for 10 seconds; defaults to 5 seconds. Pass 0 to disable timeout.
//   timeout: 10000,
// }).toBe(200);

});
//only is a annotation and this test will get execute when forbidOnly: !!process.env.CI,

// test.only('',()=>{
    
// });

test('this is another test', async({page})=>{
console.log("this is the only test which is getting executed");
});


