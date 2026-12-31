import{Page, Locator} from "@playwright/test"
import { validuser,invalideuser } from "../data/userdata"

export class user {
    readonly page :Page
    readonly username :Locator
    readonly password : Locator
    readonly login :Locator
    readonly title : Locator
    readonly logo : Locator

    constructor(page:Page){
        this.page =page
        this.username=this.page.getByPlaceholder("Username")
        this.password=this.page.getByPlaceholder("Password")
        this.login=page.getByRole("button", {name:"Login"})
        this.logo = this.page.locator(".login_logo")
        this.title=this.page.locator('.title')

    }

    async opensite() :Promise<void>{  await this.page.goto("https://saucedemo.com") }

    async credentials() :Promise<void>{ 
        await this.username.fill(validuser.username)
        await this.password.fill(validuser.password)
    }
       
    async Clogin():Promise<void>{ await this.login.click()}

    async combo():Promise<void>{
        //     const obj = new user(this.page)
        //     await obj.opensite()
        //    await obj.credentials()
        //    await obj.Clogin()
        await this.opensite()
        await this.credentials()
        await this.Clogin()

    }

}