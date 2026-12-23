import { test, expect } from '../fixtures/pages';
import validUsers from '../data/valid-users.json' with { type: 'json' };
import loginErrors from '../data/login-errors.json' with { type: 'json' };

// These tests must start logged OUT, so ignore the saved login from the setup project.
test.use({ storageState: { cookies: [], origins: [] } });

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('standard user can log in', { tag: '@smoke' }, async ({ page, loginPage, inventoryPage }) => {
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventoryPage.title).toHaveText('Products');
  });

  for (const data of validUsers) {
    test(`${data.username} can log in`, async ({ page, loginPage, inventoryPage }) => {
      await loginPage.login(data.username, 'secret_sauce');
      await expect(page).toHaveURL(/inventory\.html/);
      // performance_glitch_user needs ~5 s to show the products: allow more than the default 5 s
      await expect(inventoryPage.title).toHaveText('Products', { timeout: 15_000 });
    });
  }

  for (const data of loginErrors) {
    test(`${data.case} sees an error`, async ({ page, loginPage }) => {
      await loginPage.login(data.username, data.password);
      await expect(page).not.toHaveURL(/inventory\.html/);
      await expect(loginPage.errorMessage).toHaveText(data.error);
    });
  }
});
