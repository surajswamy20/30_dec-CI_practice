import {test, expect} from "@playwright/test"
import { usertest} from "../../fixtures/myfixture"

usertest("user lands on product page", async({productuser,customuser})=>{
    await customuser.combo()
    await expect(productuser.page_logo).toHaveText("Swag Labs")
})
//fleky
usertest("check page title", async({customuser, productuser})=>{
    await customuser.combo()
    expect( productuser.productpagetitle()).toHaveText("Products")
})
