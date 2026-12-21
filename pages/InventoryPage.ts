import { type Page, type Locator } from '@playwright/test';

export class InventoryPage {
  readonly page: Page;
  readonly title: Locator;         // test id 'title'
  readonly cartBadge: Locator;     // test id 'shopping-cart-badge'
  readonly cartLink: Locator;      // test id 'shopping-cart-link'
  readonly sortDropdown: Locator;  // test id 'product-sort-container'
  readonly sortOptions: Locator;   // the 4 <option> elements inside the dropdown
  readonly activeSort: Locator;    // test id 'active-option'
  readonly prices: Locator;        // test id 'inventory-item-price' (all 6)

  constructor(page: Page) {
    this.page = page;
    this.title = page.getByTestId('title');
    this.cartBadge = page.getByTestId('shopping-cart-badge');
    this.cartLink = page.getByTestId('shopping-cart-link');
    this.sortDropdown = page.getByTestId('product-sort-container');
    this.sortOptions = this.sortDropdown.locator('option');
    this.activeSort = page.getByTestId('active-option');
    this.prices = page.getByTestId('inventory-item-price');
  }

  // The card of one product, e.g. item('Sauce Labs Backpack').
  // Returns a Locator, so tests can assert on it or search inside it.
  item(name: string): Locator {
    return this.page.getByTestId('inventory-item').filter({ hasText: name });
  }

  async addToCart(name: string) {
    await this.item(name).getByRole('button', { name: 'Add to cart' }).click();
  }

  async sortBy(option: 'az' | 'za' | 'lohi' | 'hilo') {
    await this.sortDropdown.selectOption(option);
  }

  async openCart() {
    await this.cartLink.click();
  }

  async logout() {
    await this.page.getByRole('button', { name: 'Open Menu' }).click();
    await this.page.getByRole('button', { name: 'Logout' }).click();
  }
}
