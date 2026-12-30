import{test as base, expect} from "@playwright/test"
import {user} from "../pages/loginPage"


export type myfixture = { 
    customuser : user
}

export const userlogin =base.extend<myfixture>({
    customuser:async({page},use)=>{
        const newuser = new user(page)
        await use(newuser)
    }
})

export{expect}