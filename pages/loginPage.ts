import { Page, Locator } from "@playwright/test";
import { BasePage } from './basePage'

export class loginPage extends BasePage {
    readonly username: Locator 
    readonly password: Locator
    readonly loginButton: Locator

    readonly url = '/'


    constructor(page:Page) {
        super(page)

        this.username = page.getByPlaceholder('Username')
        this.password = page.getByPlaceholder('Password')
        this.loginButton = page.getByRole('button', { name: 'Login', exact: true })
    }

    async login(username:string, password:string){
        await this.username.fill(username)
        await this.password.fill(password)
        await this.loginButton.click();
    }

}
