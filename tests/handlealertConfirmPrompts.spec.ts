import { expect, test } from "@playwright/test";

//implement a listner for handling dailog
test("handle dailog alert",async({page})=>{
await page.goto("https://the-internet.herokuapp.com/javascript_alerts");
page.on('dialog', dailog =>{//page.on Listions continuously. It fires the callback function every single time the specified event occurs until you manually remove the listener.
    expect(dailog.type()).toEqual('alert');
    expect(dailog.message()).toEqual("I am a JS Alert");
    dailog.dismiss();
});
await page.getByRole('button', { name: 'Click for JS Alert' }).click();
});

test("handle dailog confirm",async ({page})=>{
await page.goto("https://the-internet.herokuapp.com/javascript_alerts");
page.once('dialog', dialog => {// Listens for a one-time occurrence. It fires the callback function exactly once when the event occurs for the first time, and then immediately unregisters itself.
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss();//to dismiss
    // dialog.accept();//to accept

  });
await page.getByRole('button', { name: 'Click for JS Confirm' }).click();
});

test("handle dailog prompt without entering",async({page})=>{
await page.goto("https://the-internet.herokuapp.com/javascript_alerts");
page.once('dialog', dialog => {
      console.log(`Dialog message: ${dialog.message()}`);
      expect(dialog.type()).toEqual('prompt');
      expect(dialog.defaultValue()).toEqual("");
      dialog.dismiss();
    });
  await page.getByRole('button', { name: 'Click for JS Prompt' }).click();
});

test("handle dailog prompt with entering",async({page})=>{
await page.goto("https://the-internet.herokuapp.com/javascript_alerts");
page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.accept("This is typescript playwright automation");
  });
  await page.getByRole('button', { name: 'Click for JS Prompt' }).click();
});