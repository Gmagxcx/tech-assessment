import { test } from '@playwright/test';
import { CheckoutPage } from '../pom/checkout';

test('Checkout flow', async ({ page }) => {
  const checkout = new CheckoutPage(page);

  await page.goto('https://www.saucedemo.com/');
  await page.getByTestId('username').fill('standard_user');
  await page.getByTestId('password').fill('secret_sauce');
  await page.getByTestId('login-button').click();

  await test.step('Add item to cart', async () => {
    await checkout.addItemToCart();
  });

  await test.step('Open cart', async () => {
    await checkout.goToCart();
  });

  await test.step('Verify cart items', async () => {
    await checkout.verifyCartItems();
  });

  await test.step('Begin checkout', async () => {
    await checkout.startCheckout();
  });

  await test.step('Fill user info', async () => {
    await checkout.fillInformation('Random', 'Name', '1234');
  });

  await test.step('Continue and Finish order', async () => {
    await checkout.continue();
    await checkout.finishOrder();
  });

  await test.step('Return to products page', async () => {
    await checkout.returnToProducts();
  });
});
