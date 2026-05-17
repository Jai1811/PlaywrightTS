import { test } from '@playwright/test';

test('use fill method',async ({page})=>{
    test.slow();
  await page.goto('https://www.google.com/');
  await page.getByRole('button', { name: 'Reject all' }).click();
  await page.getByRole('combobox', { name: 'Search' }).click();
  await page.getByRole('combobox', { name: 'Search' }).fill('ipl');
  await page.getByRole('combobox', { name: 'Search' }).pressSequentially(' score',{delay:500});//ust types likes a human 1 character at a time
  await page.getByRole('combobox', { name: 'Search' }).press('ArrowDown');
  await page.getByRole('combobox', { name: 'Search' }).press('Enter');
});