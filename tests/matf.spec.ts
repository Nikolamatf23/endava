import { test, expect } from '@playwright/test'

test.beforeEach(async ({page}) => {
    await page.goto('https://www.saucedemo.com/');
    await expect(page).toHaveTitle('Swag Labs');
    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await page.getByRole('textbox', {name: 'username'}).fill('standard_user');
    await page.getByRole('textbox', {name: 'password'}).fill('secret_sauce');
    await page.getByRole('button', {name: 'Login'}).click();
    
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    await expect(page).toHaveTitle('Swag Labs');
})

test('prvi test', async ({page}) => {

    await page.locator('[data-test="product-sort-container"]').selectOption('hilo');
    await expect(page.locator('[data-test="product-sort-container"]')).toHaveValue('hilo');
})

test('drugi test', async ({page}) => {

    await page.locator('[data-test="product-sort-container"]').selectOption('lohi');
    await expect(page.locator('[data-test="product-sort-container"]')).toHaveValue('lohi');

})

test('Treci test - dodavanje proizvoda u korpu', async ({page})=>{
    
})