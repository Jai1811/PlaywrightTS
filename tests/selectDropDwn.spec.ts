import { test } from '@playwright/test';

test('use fill method',async ({page})=>{

   await page.locator("#select").selectOption(["","",""]);//select mutiple items
   await  page.locator("#select").selectOption("");
   await  page.locator("").selectOption({label:"sdad"});//is label is not there and there is a visble text then it will consider this as the visible text
   await page.locator("").selectOption({value:"sda"});

});