import { test, expect } from '@playwright/test';

// saucedemo uses data-test="...", not the default data-testid
test.use({ testIdAttribute: 'data-test' });

test('standard user can log in and sees the products page', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page).toHaveURL(/inventory\.html/);
  await expect(page.getByTestId('title')).toHaveText('Products');
});

test('locked user sees an error', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.getByPlaceholder('Username').fill('locked_out_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page).not.toHaveURL(/inventory\.html/);
  await expect(page.getByTestId('error')).toHaveText('Epic sadface: Sorry, this user has been locked out.');
});

test('wrong password shows an error', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('wrong');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page).not.toHaveURL(/inventory\.html/);
  await expect(page.getByTestId('error')).toContainText('do not match');
});

test('user can add the backpack to the cart', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page).toHaveURL(/inventory\.html/);
  await expect(page.getByTestId('title')).toHaveText('Products');

  // 1. Find the product card that contains the text...
  const backpack = page.getByTestId('inventory-item').filter({ hasText: 'Sauce Labs Backpack' });
  // 2. ...then search INSIDE it (chaining)
  await backpack.getByRole('button', { name: 'Add to cart' }).click();

  await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
  await expect(backpack.getByRole('button', { name: 'Remove' })).toBeVisible();

  await page.getByTestId('shopping-cart-link').click();
  //first wait for something only the cart page has, then check the item
await expect(page.getByTestId('title')).toHaveText('Your Cart');
  await expect(page.getByTestId('inventory-item-name')).toHaveText('Sauce Labs Backpack');
});

test('user can sort products by price, low to high', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page).toHaveURL(/inventory\.html/);
  await expect(page.getByTestId('title')).toHaveText('Products');

  const sort = page.getByTestId('product-sort-container');
  const options = sort.locator('option');

  await expect(options).toHaveCount(4);
  await expect(options).toHaveText([
    'Name (A to Z)',
    'Name (Z to A)',
    'Price (low to high)',
    'Price (high to low)',
  ]);
  await sort.selectOption('lohi');
  await expect(page.getByTestId('active-option')).toHaveText('Price (low to high)');
  await expect(page.getByTestId('inventory-item-price').first()).toHaveText('$7.99');
  await expect(page.getByTestId('inventory-item-price')).toHaveText(['$7.99', '$9.99', '$15.99', '$15.99', '$29.99', '$49.99']);

});

test('user can log out and returns to the login page', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page).toHaveURL(/inventory\.html/);
  await expect(page.getByTestId('title')).toHaveText('Products');

  await page.getByRole('button', { name: 'Open Menu' }).click();
  await page.getByRole('button', { name: 'Logout' }).click();
  await expect(page).toHaveURL('https://www.saucedemo.com/');
  await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();

});