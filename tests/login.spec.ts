import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

test.describe('Login', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('standard user can log in', { tag: '@smoke' }, async ({ page }) => {
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(new InventoryPage(page).title).toHaveText('Products');
  });

  test('locked user sees an error', async ({ page }) => {
    await loginPage.login('locked_out_user', 'secret_sauce');
    await expect(page).not.toHaveURL(/inventory\.html/);
    await expect(loginPage.errorMessage).toHaveText('Epic sadface: Sorry, this user has been locked out.');
  });

  test('wrong password shows an error', async ({ page }) => {
    await loginPage.login('standard_user', 'wrong');
    await expect(page).not.toHaveURL(/inventory\.html/);
    await expect(loginPage.errorMessage).toContainText('do not match');
  });

  test('empty username and password shows an error', async () => {
    await loginPage.login('', '');
    await expect(loginPage.errorMessage).toHaveText('Epic sadface: Username is required');
  });
});
