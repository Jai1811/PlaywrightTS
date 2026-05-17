import { Locator, Page } from "@playwright/test";

//export keyword is used so that we can import this class
export class LoginPage{
    
    readonly page: Page;
    readonly userName: Locator;
    readonly password: Locator;
    readonly loginBtn: Locator;

    constructor(page: Page) { 
        this.page = page;
        this.userName = page.locator("");
        this.password = page.locator("");
        this.loginBtn = page.locator("");
    }

    async openApplication(URL:string) { 
        await this.page.goto(URL);
    }

    async login(userNameValue:string, passwordValue:string){ 
      await  this.userName.fill(userNameValue);
      await  this.password.fill(passwordValue);
      await  this.loginBtn.click();
    }
    



}