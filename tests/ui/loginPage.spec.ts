import{test, expect} from "@playwright/test"
import { userlogin} from "../../fixtures/myfixture"

test("user can login", async({page})=>{
    await page.goto("https://saucedemo.com")
    await page.getByPlaceholder("Username").fill("standard_user")
    await page.getByPlaceholder("Password").fill("secret_sauce")
    await page.getByRole("button", {name:"Login"}).click()
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
})

userlogin("user can login using customfixture", async({page,customuser})=>{
    await customuser.combo()
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
})

userlogin("verify the page logo", async({page,customuser})=>{
    await customuser.opensite()
    await expect(customuser.logo).toContainText("Swag Labs")
})

userlogin("after login page", async({page,customuser})=>{
    await customuser.combo()
    expect(customuser.title).toHaveText("Products")
})