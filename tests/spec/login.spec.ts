import {test } from "@playwright/test"
import { LoginPageUpdated } from "../pages/loginPageUpdated"
import {testData} from "../../data/testData"

const {userName , password , invalidPassword} = testData

test.describe("Login scenarios" , ()=>
{

   test.beforeEach("Open Browser" , async({page})=>
    {
    let loginPage = new LoginPageUpdated(page);
    await loginPage.naviagetToHomeScreen()

    }) 

    
    test("Validate login with valid input" , async ({page})=>
    {
        const loginPage = new LoginPageUpdated(page)
        await loginPage.addUserDetails(userName , password)
        await loginPage.assertLoginSuccessful();
    })

    test("Validate login with invalid input" , async ({page})=>
    {
        const loginPage = new LoginPageUpdated(page)
        await loginPage.addUserDetails(userName , invalidPassword)
        await loginPage.assertLoginError()
    })
})