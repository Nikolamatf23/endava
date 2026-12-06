import { type Locator, type Page } from '@playwright/test';
import { BasePage } from './basePage';

export class InventoryPage extends BasePage {
  readonly productsTitle: Locator;
  private readonly items: Locator;

  constructor(page: Page) {
    super(page);
    this.productsTitle = page.getByText('Products', { exact: true });
    this.items = page.locator('[data-test="inventory-item"]');
  }

  async addToCart(productName: string) {
    const product = this.items.filter({
      has: this.page.getByText(productName, { exact: true }),
    });
    await product.getByRole('button', { name: 'Add to cart', exact: true }).click();
  }
}
