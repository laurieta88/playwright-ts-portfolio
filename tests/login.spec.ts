import { test, expect } from '../fixtures/pages';

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('standard user can log in', { tag: '@smoke' }, async ({ page, loginPage, inventoryPage }) => {
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventoryPage.title).toHaveText('Products');
  });

  test('locked user sees an error', async ({ page, loginPage }) => {
    await loginPage.login('locked_out_user', 'secret_sauce');
    await expect(page).not.toHaveURL(/inventory\.html/);
    await expect(loginPage.errorMessage).toHaveText('Epic sadface: Sorry, this user has been locked out.');
  });

  test('wrong password shows an error', async ({ page, loginPage }) => {
    await loginPage.login('standard_user', 'wrong');
    await expect(page).not.toHaveURL(/inventory\.html/);
    await expect(loginPage.errorMessage).toContainText('do not match');
  });

  test('empty username and password shows an error', async ({ loginPage }) => {
    await loginPage.login('', '');
    await expect(loginPage.errorMessage).toHaveText('Epic sadface: Username is required');
  });
});
