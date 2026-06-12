import { Page , Locator , expect } from "@playwright/test"


export class LoginPageUpdated
{
   
    protected page : Page

    constructor(page : Page)
    {
       this.page = page
    }


    loginElements = 
    {

        elemEmailInput : ()=> this.page.locator("#username") ,
        elemPaasswordInput : () => this.page.locator("#password"),
        elemLoginButton: () => this.page.locator('//*[@type="submit"]'),
        elemPageFlash : ()=>  this.page.locator("#flash"),
        elemLogoutButton : ()=> this.page.locator("//*[@href='/logout']")
    }


    async naviagetToHomeScreen()
    {
        await this.page.goto("https://the-internet.herokuapp.com/login")
    }

   async addUserDetails(userName : string , password : string)
    {
       await this.loginElements.elemEmailInput().fill(userName)
        await this.loginElements.elemPaasswordInput().fill(password)
        await this.loginElements.elemLoginButton().click()

    }

    async assertLoginSuccessful()
    {
       await expect(this.loginElements.elemPageFlash()).toContainText("You logged into a secure area!")
       await expect(this.loginElements.elemLogoutButton()).toBeVisible()
    }

    async assertLoginError()
    {
       const message = (await this.loginElements.elemPageFlash().textContent())?.trim();
       await expect(message).toContain("Your password is invalid!");
    }


}