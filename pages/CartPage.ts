import { type Page, type Locator } from '@playwright/test';

export class CartPage {
  readonly title: Locator;      // test id 'title'
  readonly itemNames: Locator;  // test id 'inventory-item-name'

  constructor(page: Page) {
    this.title = page.getByTestId('title');
    this.itemNames = page.getByTestId('inventory-item-name');
  }
}
