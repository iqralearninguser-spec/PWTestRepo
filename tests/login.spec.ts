import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('Login Page', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('positive scenario: logs in successfully with valid credentials and logs out', async ({ page }) => {
    await loginPage.login('tomsmith', 'SuperSecretPassword!');

    const flash = await loginPage.getFlashMessage();
    expect(flash).toContain('You logged into a secure area!');
    expect(page.url()).toContain('/secure');

    await loginPage.logout();
    expect(page.url()).toContain('/login');
  });

  test('negative scenario: shows an error with invalid credentials', async ({ page }) => {
    await loginPage.login('wronguser', 'wrongpassword');

    const flash = await loginPage.getFlashMessage();
    expect(flash).toMatch(/Your (username|password) is invalid!/);
  });
});
