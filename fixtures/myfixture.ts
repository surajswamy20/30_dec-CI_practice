import{test as base, expect} from "@playwright/test"
import {user} from "../pages/loginPage"
import{productpage} from "../pages/productPage"


export type myfixture = { 
    customuser : user,
    productuser : productpage
}

export const usertest =base.extend<myfixture>({
    customuser:async({page},use)=>{
        const newuser = new user(page)
        await use(newuser)
    },
     productuser:async({page},use)=>{
        const newuser= new productpage(page)
        await use(newuser)
    }
})

export const producttest=base.extend<myfixture>({
   
})

export{expect}