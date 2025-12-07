import { test } from '@playwright/test';
import { LoginPage } from '../pom/LoginPage';

test('Successful Login', async ({ page }) => {
  const login = new LoginPage(page);

  await test.step('Navigate to Login Page', async () => {
    await login.goto();
  });

  await test.step('Enter Username and Password', async () => {
    await login.login('standard_user', 'secret_sauce');
  });

  await test.step('Verify login success', async () => {
    await login.assertLoggedIn();
  });
});
