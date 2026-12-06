import { expect, test } from '@playwright/test';
import { CartPage } from '../pages/cartPage';
import { CheckoutPage } from '../pages/checkoutPage';
import { InventoryPage } from '../pages/inventoryPage';
import { loginPage } from '../pages/loginPage';

test('Standard user can complete a purchase', async ({ page }) => {
  const login = new loginPage(page);
  const inventory = new InventoryPage(page);
  const cart = new CartPage(page);
  const checkout = new CheckoutPage(page);
  const productNames = [
    'Sauce Labs Bike Light',
    'Sauce Labs Bolt T-Shirt',
    'Sauce Labs Onesie',
  ];

  await test.step('Log in', async () => {
    await login.open('https://www.saucedemo.com/');
    await login.login('standard_user', 'secret_sauce');

    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(inventory.productsTitle).toBeVisible();
  });

  await test.step('Add the products to the cart', async () => {
    for (const productName of productNames) {
      await inventory.addToCart(productName);
    }
    await expect(cart.badge).toHaveText(String(productNames.length));
    await cart.openCart();

    await expect(page).toHaveURL(/\/cart\.html$/);
    await expect(cart.items).toHaveCount(productNames.length);
    for (const productName of productNames) {
      await expect(cart.productName(productName)).toBeVisible();
    }
    await expect(cart.quantity).toHaveText(productNames.map(() => '1'));
  });

  await test.step('Enter checkout details and review the order', async () => {
    await cart.startCheckout();
    await checkout.fillDetails('Nikola', 'Dimitrijevic', '11090');
    await checkout.continueToOverview();

    await expect(page).toHaveURL(/\/checkout-step-two\.html$/);
    await expect(checkout.overviewTitle).toBeVisible();
    for (const productName of productNames) {
      await expect(checkout.productName(productName)).toBeVisible();
    }
  });

  await test.step('Finish the order and verify confirmation', async () => {
    await checkout.finishOrder();

    await expect(page).toHaveURL(/\/checkout-complete\.html$/);
    await expect(checkout.confirmation).toBeVisible();
    await expect(cart.badge).toHaveCount(0);
  });
});
