import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';

test.describe('Inventory', () => {
  let inventoryPage: InventoryPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    inventoryPage = new InventoryPage(page);
    await expect(inventoryPage.title).toHaveText('Products');
  });

  test('user can add the backpack to the cart', { tag: ['@smoke', '@cart'] }, async ({ page }) => {
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await expect(inventoryPage.cartBadge).toHaveText('1');
    await expect(inventoryPage.item('Sauce Labs Backpack').getByRole('button', { name: 'Remove' })).toBeVisible();

    await inventoryPage.openCart();
    //first wait for something only the cart page has, then check the item
    const cartPage = new CartPage(page);
    await expect(cartPage.title).toHaveText('Your Cart');
    await expect(cartPage.itemNames).toHaveText('Sauce Labs Backpack');
  });

  test('user can sort products by price, low to high', async () => {
    // array form checks the count (4) and each label in order
    await expect(inventoryPage.sortOptions).toHaveText([
      'Name (A to Z)',
      'Name (Z to A)',
      'Price (low to high)',
      'Price (high to low)',
    ]);
    await inventoryPage.sortBy('lohi');
    await expect(inventoryPage.activeSort).toHaveText('Price (low to high)');
    await expect(inventoryPage.prices).toHaveText(['$7.99', '$9.99', '$15.99', '$15.99', '$29.99', '$49.99']);
  });

  test('user can log out and returns to the login page', async ({ page }) => {
    await inventoryPage.logout();
    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
  });
});