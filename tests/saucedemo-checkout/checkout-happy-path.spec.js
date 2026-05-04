const { test, expect } = require('@playwright/test');

// Test configuration for multiple browsers
test.describe.configure({ mode: 'parallel' });

test.describe('Checkout Happy Path - SCRUM-101', () => {
  // Test data
  const baseUrl = 'https://www.saucedemo.com';
  const validCredentials = {
    username: 'standard_user',
    password: 'secret_sauce'
  };
  const checkoutInfo = {
    firstName: 'John',
    lastName: 'Doe',
    postalCode: '12345'
  };

  test.beforeEach(async ({ page }) => {
    // Navigate to base URL
    await page.goto(baseUrl);
  });

  test('TC-005: Submit valid checkout information and complete order', async ({ page }) => {
    // Step 1: Login
    await page.locator('[data-test="username"]').fill(validCredentials.username);
    await page.locator('[data-test="password"]').fill(validCredentials.password);
    await page.locator('[data-test="login-button"]').click();
    
    // Verify login successful - should be on inventory page
    await expect(page).toHaveURL(/.*inventory.html/);
    await expect(page.locator('.title')).toHaveText('Products');

    // Step 2: Add items to cart
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();

    // Step 3: Navigate to cart
    await page.goto(`${baseUrl}/cart.html`);
    
    // Verify cart page
    await expect(page.locator('.title')).toHaveText('Your Cart');
    await expect(page.locator('[data-test="checkout"]')).toBeVisible();

    // Step 4: Click checkout
    await page.locator('[data-test="checkout"]').click();

    // Verify checkout information page
    await expect(page).toHaveURL(/.*checkout-step-one.html/);
    await expect(page.locator('.title')).toHaveText('Checkout: Your Information');

    // Step 5: Fill checkout information
    await page.locator('[data-test="firstName"]').fill(checkoutInfo.firstName);
    await page.locator('[data-test="lastName"]').fill(checkoutInfo.lastName);
    await page.locator('[data-test="postalCode"]').fill(checkoutInfo.postalCode);

    // Step 6: Click continue
    await page.locator('[data-test="continue"]').click();

    // Verify checkout overview page
    await expect(page).toHaveURL(/.*checkout-step-two.html/);
    await expect(page.locator('.title')).toHaveText('Checkout: Overview');

    // Verify order summary elements
    await expect(page.locator('text=Payment Information')).toBeVisible();
    await expect(page.locator('text=Shipping Information')).toBeVisible();
    await expect(page.locator('text=Price Total')).toBeVisible();

    // Step 7: Click finish
    await page.locator('[data-test="finish"]').click();

    // Verify order completion page
    await expect(page).toHaveURL(/.*checkout-complete.html/);
    await expect(page.locator('.title')).toHaveText('Checkout: Complete!');
    await expect(page.locator('text=Thank you for your order!')).toBeVisible();
    await expect(page.locator('[data-test="back-to-products"]')).toBeVisible();

    // Step 8: Click back home
    await page.locator('[data-test="back-to-products"]').click();

    // Verify back to inventory page
    await expect(page).toHaveURL(/.*inventory.html/);
  });

  test('TC-014: Complete order successfully with single item', async ({ page }) => {
    // Login
    await page.locator('[data-test="username"]').fill(validCredentials.username);
    await page.locator('[data-test="password"]').fill(validCredentials.password);
    await page.locator('[data-test="login-button"]').click();
    await expect(page).toHaveURL(/.*inventory.html/);

    // Add single item
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

    // Navigate through checkout
    await page.goto(`${baseUrl}/cart.html`);
    await page.locator('[data-test="checkout"]').click();

    // Fill form
    await page.locator('[data-test="firstName"]').fill(checkoutInfo.firstName);
    await page.locator('[data-test="lastName"]').fill(checkoutInfo.lastName);
    await page.locator('[data-test="postalCode"]').fill(checkoutInfo.postalCode);
    await page.locator('[data-test="continue"]').click();

    // Verify overview
    await expect(page).toHaveURL(/.*checkout-step-two.html/);
    await expect(page.locator('.title')).toHaveText('Checkout: Overview');

    // Complete order
    await page.locator('[data-test="finish"]').click();

    // Verify completion
    await expect(page).toHaveURL(/.*checkout-complete.html/);
    await expect(page.locator('text=Thank you for your order!')).toBeVisible();
  });

  test('TC-015: Navigate back home after order completion', async ({ page }) => {
    // Login and complete order
    await page.locator('[data-test="username"]').fill(validCredentials.username);
    await page.locator('[data-test="password"]').fill(validCredentials.password);
    await page.locator('[data-test="login-button"]').click();
    
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.goto(`${baseUrl}/cart.html`);
    await page.locator('[data-test="checkout"]').click();
    
    await page.locator('[data-test="firstName"]').fill(checkoutInfo.firstName);
    await page.locator('[data-test="lastName"]').fill(checkoutInfo.lastName);
    await page.locator('[data-test="postalCode"]').fill(checkoutInfo.postalCode);
    await page.locator('[data-test="continue"]').click();
    
    await page.locator('[data-test="finish"]').click();
    await expect(page).toHaveURL(/.*checkout-complete.html/);

    // Click back home
    await page.locator('[data-test="back-to-products"]').click();

    // Verify navigation back to products
    await expect(page).toHaveURL(/.*inventory.html/);
    await expect(page.locator('.title')).toHaveText('Products');
  });

  test('TC-003: Continue shopping from cart', async ({ page }) => {
    // Login
    await page.locator('[data-test="username"]').fill(validCredentials.username);
    await page.locator('[data-test="password"]').fill(validCredentials.password);
    await page.locator('[data-test="login-button"]').click();
    await expect(page).toHaveURL(/.*inventory.html/);

    // Add item to cart
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

    // Navigate to cart
    await page.goto(`${baseUrl}/cart.html`);
    await expect(page.locator('.title')).toHaveText('Your Cart');

    // Click continue shopping
    await page.locator('[data-test="continue-shopping"]').click();

    // Verify back to inventory
    await expect(page).toHaveURL(/.*inventory.html/);
    await expect(page.locator('.title')).toHaveText('Products');
  });
});
