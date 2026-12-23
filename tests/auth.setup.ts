import { test as setup, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

const authFile = 'playwright/.auth/user.json';

setup('log in as standard_user', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
  await expect(new InventoryPage(page).title).toHaveText('Products');

  await page.context().storageState({ path: authFile });
});
