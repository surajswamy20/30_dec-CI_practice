import { Page, Locator } from "@playwright/test";
import { usertest} from "../fixtures/myfixture"

export class productpage{
    readonly page :Page
    readonly page_logo:Locator
    readonly page_title:Locator
    readonly cart_container :Locator

    constructor(page:Page){
        this.page=page
        this.page_logo= this.page.locator(".app_logo")
        this.page_title= this.page.locator(".title")
        this.cart_container=this.page.locator("#shopping_cart_container")
    }

async producpagelogo():Promise<void>{
    this.page_logo
}

 productpagetitle(): Locator{
    return this.page_title
}

async cartcontainer():Promise<void>{
    this.cart_container
}
    
}