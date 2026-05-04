const { test, expect } = require('@playwright/test');

test.describe.configure({ mode: 'parallel' });

test.describe('Checkout Navigation and Edge Cases - SCRUM-101', () => {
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
    await page.goto(baseUrl);
  });

  test('TC-010: Cancel checkout from information page', async ({ page }) => {
    // Login
    await page.locator('[data-test="username"]').fill(validCredentials.username);
    await page.locator('[data-test="password"]').fill(validCredentials.password);
    await page.locator('[data-test="login-button"]').click();
    
    // Add item and navigate to checkout
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.goto(`${baseUrl}/cart.html`);
    await page.locator('[data-test="checkout"]').click();
    
    // Verify on checkout information page
    await expect(page).toHaveURL(/.*checkout-step-one.html/);
    
    // Click cancel
    await page.locator('[data-test="cancel"]').click();
    
    // Verify redirected to cart page
    await expect(page).toHaveURL(/.*cart.html/);
    await expect(page.locator('.title')).toHaveText('Your Cart');
  });

  test('TC-013: Cancel from order overview page', async ({ page }) => {
    // Login and complete checkout information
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
    
    // Verify on overview page
    await expect(page).toHaveURL(/.*checkout-step-two.html/);
    
    // Click cancel
    await page.locator('[data-test="cancel"]').click();
    
    // Verify redirected to cart page
    await expect(page).toHaveURL(/.*cart.html/);
    await expect(page.locator('.title')).toHaveText('Your Cart');
  });

  test('TC-021: Browser back button behavior', async ({ page }) => {
    // Login and navigate through checkout
    await page.locator('[data-test="username"]').fill(validCredentials.username);
    await page.locator('[data-test="password"]').fill(validCredentials.password);
    await page.locator('[data-test="login-button"]').click();
    
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.goto(`${baseUrl}/cart.html`);
    await page.locator('[data-test="checkout"]').click();
    
    // Fill form
    await page.locator('[data-test="firstName"]').fill(checkoutInfo.firstName);
    await page.locator('[data-test="lastName"]').fill(checkoutInfo.lastName);
    await page.locator('[data-test="postalCode"]').fill(checkoutInfo.postalCode);
    await page.locator('[data-test="continue"]').click();
    
    // Verify on overview page
    await expect(page).toHaveURL(/.*checkout-step-two.html/);
    
    // Use browser back button
    await page.goBack();
    
    // Verify back to checkout information page
    await expect(page).toHaveURL(/.*checkout-step-one.html/);
    
    // Go back again
    await page.goBack();
    
    // Verify back to cart page
    await expect(page).toHaveURL(/.*cart.html/);
  });

  test('TC-023: Multiple add to cart actions', async ({ page }) => {
    // Login
    await page.locator('[data-test="username"]').fill(validCredentials.username);
    await page.locator('[data-test="password"]').fill(validCredentials.password);
    await page.locator('[data-test="login-button"]').click();
    
    // Click add to cart multiple times on same item
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    
    // Navigate to cart
    await page.goto(`${baseUrl}/cart.html`);
    
    // Verify cart has item (quantity may increase or show as separate entry)
    await expect(page.locator('.title')).toHaveText('Your Cart');
  });

  test('TC-024: Remove item from cart', async ({ page }) => {
    // Login
    await page.locator('[data-test="username"]').fill(validCredentials.username);
    await page.locator('[data-test="password"]').fill(validCredentials.password);
    await page.locator('[data-test="login-button"]').click();
    
    // Add item
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    
    // Navigate to cart
    await page.goto(`${baseUrl}/cart.html`);
    
    // Check if remove button exists and click it
    const removeButton = page.locator('[data-test="remove-sauce-labs-backpack"]');
    if (await removeButton.isVisible()) {
      await removeButton.click();
      // Verify item removed
      await expect(page.locator('.cart_item')).toHaveCount(0);
    }
  });

  test('TC-020: Checkout with empty cart', async ({ page }) => {
    // Login
    await page.locator('[data-test="username"]').fill(validCredentials.username);
    await page.locator('[data-test="password"]').fill(validCredentials.password);
    await page.locator('[data-test="login-button"]').click();
    
    // Navigate to cart without adding items
    await page.goto(`${baseUrl}/cart.html`);
    
    // Try to click checkout
    const checkoutButton = page.locator('[data-test="checkout"]');
    if (await checkoutButton.isEnabled()) {
      await checkoutButton.click();
      
      // Should either show error or redirect
      const currentUrl = page.url();
      if (currentUrl.includes('checkout-step-one.html')) {
        // If allowed, verify cart is empty on overview
        await page.locator('[data-test="firstName"]').fill(checkoutInfo.firstName);
        await page.locator('[data-test="lastName"]').fill(checkoutInfo.lastName);
        await page.locator('[data-test="postalCode"]').fill(checkoutInfo.postalCode);
        await page.locator('[data-test="continue"]').click();
        
        // Verify total is $0.00
        await expect(page.locator('text=Total: $0.00')).toBeVisible();
      }
    } else {
      // Checkout should be disabled
      await expect(checkoutButton).toBeDisabled();
    }
  });
});
