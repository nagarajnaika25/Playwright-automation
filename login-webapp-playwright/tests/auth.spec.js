import { test, expect } from '@playwright/test';
import { LoginPage } from '../src/pages/LoginPage.js';
import { DashboardPage } from '../src/pages/DashboardPage.js';
import { testConfig } from '../src/config/testConfig.js';

test.describe('Authentication flow', () => {
  test('logs in with valid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);

    await loginPage.goto();
    await loginPage.login(testConfig.users.standard.username, testConfig.users.standard.password);
    await expect(await dashboardPage.isLoaded()).toBeTruthy();
    await expect(page).toHaveURL(/inventory.html/);
  });

  test('logs out and returns to login screen', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);

    await loginPage.goto();
    await loginPage.login(testConfig.users.standard.username, testConfig.users.standard.password);
    await expect(await dashboardPage.isLoaded()).toBeTruthy();
    await dashboardPage.logout();
    await expect(await loginPage.isVisible()).toBeTruthy();
    await expect(page).toHaveURL(/index.html/);
  });
});
