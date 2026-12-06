import { type Locator, type Page } from '@playwright/test';
import { BasePage } from './basePage';

export class CartPage extends BasePage {
  readonly items: Locator;
  readonly quantity: Locator;
  readonly badge: Locator;
  private readonly cartLink: Locator;
  private readonly checkoutButton: Locator;

  constructor(page: Page) {
    super(page);
    this.items = page.locator('[data-test="inventory-item"]');
    this.quantity = this.items.locator('[data-test="item-quantity"]');
    this.badge = page.locator('[data-test="shopping-cart-badge"]');
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
    this.checkoutButton = page.getByRole('button', { name: 'Checkout', exact: true });
  }

  productName(name: string) {
    return this.items.getByText(name, { exact: true });
  }

  async openCart() {
    await this.cartLink.click();
  }

  async startCheckout() {
    await this.checkoutButton.click();
  }
}
