import { defineConfig, devices } from '@playwright/test';


// dotenv.config({
//   path:`./env/.env.${process.env.TESTENV}`
// })

export default defineConfig({
  //to execute test based on tags
  // grep: /API/,
  //to skip the test with specific tags
  //grepInvert:/API/,
  // globalSetup: './global-setup-not-recommended.ts',
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: false,
 
   // Fail the build on CI if you accidentally left test.only in the source code.
  forbidOnly: !!process.env.CI,

    // Retry on CI only
  retries: process.env.CI ? 2 : 0,

    // Limit parallel workers on CI
  // workers : process.env.CI ? 2 : 1,
  
  // Global timeout per test
  timeout: 30000,

  // Expect timeout for assertions
  expect: {
    timeout: 30000,
  },

  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  // reporter: [['list'], ['line'], ['dot'], ['blob'], ['json', { outputFile: './testReports/results.json' }],
  //   ['html', { open: 'never', outputFile: './testReports' }], ['junit', { outputFile: './testReports/results.xml' }]],
  // reporter:process.env.CI?'dot':'list' //for CI
  reporter: [['html', { open: 'never', outputFile: './testReports' }]]

  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('')`. */
    // baseURL: 'http://localhost:3000',

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    //currently using on
    trace: 'on',
    screenshot: 'on',
    video: 'on',
    headless: false,
    // storageState:'./playwright/.auth/auth.json'
  },

  /* Configure projects for major browsers */
  projects: [
    // {
    //   name: 'setup',
    //   testMatch: '**/*.setup.ts'
    //   // testMatch: "global.setup.ts" //better to provide a reg here since there can be lots of setup files
    // },
    {
      name: 'chromium',
      // dependencies:['setup'],
      use: {
        ...devices['Desktop Chrome'],
        storageState: './playwright/.auth/auth.json'
      }
    },
    {
      name: 'firefox',
      // dependencies: ['setup'],
      use: {
        ...devices['Desktop Firefox'],
        storageState: './playwright/.auth/auth.json'
      },
    }

    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },

    /* Test against mobile viewports. */
    //  {
    //    name: 'Mobile Chrome',
    //    use: { ...devices['Pixel 5'] },
    //  },
    //  {
    //    name: 'Mobile Safari',
    //    use: { ...devices['iPhone 12'] },
    //  },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
