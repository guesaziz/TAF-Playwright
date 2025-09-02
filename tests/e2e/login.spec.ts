import { test, expect } from '../src/fixtures/test.fixtures';
import testData from '../src/data/users.json';

test.describe('Login Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('Should login successfully with valid credentials', async ({ loginPage, dashboardPage }) => {
    await loginPage.login(testData.validUser.email, testData.validUser.password);
    await dashboardPage.waitForPageReady();
    
    const isLoggedIn = await dashboardPage.isUserLoggedIn();
    expect(isLoggedIn).toBeTruthy();
  });

  test('Should show error with invalid credentials', async ({ loginPage }) => {
    await loginPage.login('invalid@email.com', 'wrongpassword');
    
    const errorMessage = await loginPage.getErrorMessage();
    expect(errorMessage).toContain('Invalid credentials');
  });

  test('Should redirect to forgot password page', async ({ loginPage, page }) => {
    await loginPage.clickForgotPassword();
    
    await expect(page).toHaveURL(/.*forgot-password/);
  });

  test.describe('Login Form Validation', () => {
    test('Should disable login button with empty fields', async ({ loginPage }) => {
      const isEnabled = await loginPage.isLoginButtonEnabled();
      expect(isEnabled).toBeFalsy();
    });

    test('Should validate email format', async ({ loginPage }) => {
      await loginPage.fillInput(loginPage.emailInput, 'invalid-email');
      await loginPage.fillInput(loginPage.passwordInput, 'password');
      
      const errorMessage = await loginPage.getErrorMessage();
      expect(errorMessage).toContain('Please enter a valid email');
    });
  });
});