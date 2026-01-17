import { test, expect } from '@playwright/test';
import { LoginPage } from '../src/pages/LoginPage.js';
import { testConfig } from '../src/config/testConfig.js';

test.describe('Negative login scenarios', () => {
  test('shows error for invalid password', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login(testConfig.users.invalid.username, testConfig.users.invalid.password);
    const message = await loginPage.getErrorText();
    expect(message.toLowerCase()).toContain('do not match');
  });

  test('shows error for locked out user', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login(testConfig.users.locked.username, testConfig.users.locked.password);
    const message = await loginPage.getErrorText();
    expect(message.toLowerCase()).toContain('locked out');
  });

  test('requires username and password', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login('', '');
    const message = await loginPage.getErrorText();
    expect(message.toLowerCase()).toContain('username is required');
  });
});
