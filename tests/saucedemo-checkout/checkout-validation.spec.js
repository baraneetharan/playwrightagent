const { test, expect } = require('@playwright/test');

test.describe.configure({ mode: 'parallel' });

test.describe('Checkout Validation Tests - SCRUM-101', () => {
  const baseUrl = 'https://www.saucedemo.com';
  const validCredentials = {
    username: 'standard_user',
    password: 'secret_sauce'
  };

  test.beforeEach(async ({ page }) => {
    // Login and navigate to checkout
    await page.goto(baseUrl);
    await page.locator('[data-test="username"]').fill(validCredentials.username);
    await page.locator('[data-test="password"]').fill(validCredentials.password);
    await page.locator('[data-test="login-button"]').click();
    
    // Add item to cart
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    
    // Navigate to checkout
    await page.goto(`${baseUrl}/cart.html`);
    await page.locator('[data-test="checkout"]').click();
    
    // Verify on checkout information page
    await expect(page).toHaveURL(/.*checkout-step-one.html/);
  });

  test('TC-006: Empty First Name validation', async ({ page }) => {
    // Leave First Name empty
    await page.locator('[data-test="lastName"]').fill('Doe');
    await page.locator('[data-test="postalCode"]').fill('12345');
    
    // Click continue
    await page.locator('[data-test="continue"]').click();
    
    // Verify error message
    await expect(page.locator('[data-test="error"]')).toContainText('First Name is required');
    
    // Verify still on checkout information page
    await expect(page).toHaveURL(/.*checkout-step-one.html/);
  });

  test('TC-007: Empty Last Name validation', async ({ page }) => {
    // Fill First Name and Zip, leave Last Name empty
    await page.locator('[data-test="firstName"]').fill('John');
    await page.locator('[data-test="postalCode"]').fill('12345');
    
    // Click continue
    await page.locator('[data-test="continue"]').click();
    
    // Verify error message
    await expect(page.locator('[data-test="error"]')).toContainText('Last Name is required');
    
    // Verify still on checkout information page
    await expect(page).toHaveURL(/.*checkout-step-one.html/);
  });

  test('TC-008: Empty Zip/Postal Code validation', async ({ page }) => {
    // Fill First Name and Last Name, leave Zip empty
    await page.locator('[data-test="firstName"]').fill('John');
    await page.locator('[data-test="lastName"]').fill('Doe');
    
    // Click continue
    await page.locator('[data-test="continue"]').click();
    
    // Verify error message
    await expect(page.locator('[data-test="error"]')).toContainText('Postal Code is required');
    
    // Verify still on checkout information page
    await expect(page).toHaveURL(/.*checkout-step-one.html/);
  });

  test('TC-009: All fields empty validation', async ({ page }) => {
    // Leave all fields empty
    // Click continue
    await page.locator('[data-test="continue"]').click();
    
    // Verify error message
    await expect(page.locator('[data-test="error"]')).toBeVisible();
    
    // Verify still on checkout information page
    await expect(page).toHaveURL(/.*checkout-step-one.html/);
  });

  test('TC-017: Invalid characters in First Name', async ({ page }) => {
    // Enter special characters in First Name
    await page.locator('[data-test="firstName"]').fill('John@#$%');
    await page.locator('[data-test="lastName"]').fill('Doe');
    await page.locator('[data-test="postalCode"]').fill('12345');
    
    // Click continue
    await page.locator('[data-test="continue"]').click();
    
    // System should either accept or show validation
    // If accepted, should be on overview page
    // If rejected, should show error and stay on info page
    const currentUrl = page.url();
    if (currentUrl.includes('checkout-step-two.html')) {
      // Accepted - verify on overview page
      await expect(page.locator('.title')).toHaveText('Checkout: Overview');
    } else {
      // Rejected - verify error message
      await expect(page.locator('[data-test="error"]')).toBeVisible();
    }
  });

  test('TC-018: Invalid Zip/Postal Code format', async ({ page }) => {
    // Enter invalid postal code format (letters instead of numbers)
    await page.locator('[data-test="firstName"]').fill('John');
    await page.locator('[data-test="lastName"]').fill('Doe');
    await page.locator('[data-test="postalCode"]').fill('ABC');
    
    // Click continue
    await page.locator('[data-test="continue"]').click();
    
    // System should either accept or show validation
    const currentUrl = page.url();
    if (currentUrl.includes('checkout-step-two.html')) {
      await expect(page.locator('.title')).toHaveText('Checkout: Overview');
    } else {
      await expect(page.locator('[data-test="error"]')).toBeVisible();
    }
  });

  test('TC-019: Very long input in fields', async ({ page }) => {
    // Enter very long text (100+ characters)
    const longText = 'a'.repeat(100);
    
    await page.locator('[data-test="firstName"]').fill(longText);
    await page.locator('[data-test="lastName"]').fill(longText);
    await page.locator('[data-test="postalCode"]').fill(longText);
    
    // Click continue
    await page.locator('[data-test="continue"]').click();
    
    // Verify no application crash
    // Should either accept or show validation
    await expect(page).not.toHaveTitle(/Error/);
  });
});
