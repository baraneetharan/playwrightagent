const { test, expect } = require('@playwright/test');

test.describe.configure({ mode: 'parallel' });

test.describe('Cart Review Tests - SCRUM-101', () => {
  const baseUrl = 'https://www.saucedemo.com';
  const validCredentials = {
    username: 'standard_user',
    password: 'secret_sauce'
  };

  test.beforeEach(async ({ page }) => {
    await page.goto(baseUrl);
  });

  test('TC-001: View cart with multiple items', async ({ page }) => {
    // Login
    await page.locator('[data-test="username"]').fill(validCredentials.username);
    await page.locator('[data-test="password"]').fill(validCredentials.password);
    await page.locator('[data-test="login-button"]').click();
    
    // Add multiple items
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
    
    // Navigate to cart
    await page.goto(`${baseUrl}/cart.html`);
    
    // Verify cart page
    await expect(page).toHaveURL(/.*cart.html/);
    await expect(page.locator('.title')).toHaveText('Your Cart');
    
    // Verify cart elements
    await expect(page.locator('[data-test="continue-shopping"]')).toBeVisible();
    await expect(page.locator('[data-test="checkout"]')).toBeVisible();
    
    // Verify cart has items
    await expect(page.locator('.cart_item')).toHaveCount(2);
  });

  test('TC-002: View cart with single item', async ({ page }) => {
    // Login
    await page.locator('[data-test="username"]').fill(validCredentials.username);
    await page.locator('[data-test="password"]').fill(validCredentials.password);
    await page.locator('[data-test="login-button"]').click();
    
    // Add single item
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    
    // Navigate to cart
    await page.goto(`${baseUrl}/cart.html`);
    
    // Verify cart page
    await expect(page.locator('.title')).toHaveText('Your Cart');
    
    // Verify single item displayed
    await expect(page.locator('.cart_item')).toHaveCount(1);
    
    // Verify navigation buttons
    await expect(page.locator('[data-test="continue-shopping"]')).toBeVisible();
    await expect(page.locator('[data-test="checkout"]')).toBeVisible();
  });

  test('TC-004: Navigate to checkout information page', async ({ page }) => {
    // Login
    await page.locator('[data-test="username"]').fill(validCredentials.username);
    await page.locator('[data-test="password"]').fill(validCredentials.password);
    await page.locator('[data-test="login-button"]').click();
    
    // Add item
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    
    // Navigate to cart
    await page.goto(`${baseUrl}/cart.html`);
    
    // Click checkout
    await page.locator('[data-test="checkout"]').click();
    
    // Verify checkout information page
    await expect(page).toHaveURL(/.*checkout-step-one.html/);
    await expect(page.locator('.title')).toHaveText('Checkout: Your Information');
    
    // Verify form fields
    await expect(page.locator('[data-test="firstName"]')).toBeVisible();
    await expect(page.locator('[data-test="lastName"]')).toBeVisible();
    await expect(page.locator('[data-test="postalCode"]')).toBeVisible();
    
    // Verify buttons
    await expect(page.locator('[data-test="cancel"]')).toBeVisible();
    await expect(page.locator('[data-test="continue"]')).toBeVisible();
  });

  test('TC-011: View order overview', async ({ page }) => {
    // Login
    await page.locator('[data-test="username"]').fill(validCredentials.username);
    await page.locator('[data-test="password"]').fill(validCredentials.password);
    await page.locator('[data-test="login-button"]').click();
    
    // Add item and navigate to checkout
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.goto(`${baseUrl}/cart.html`);
    await page.locator('[data-test="checkout"]').click();
    
    // Fill checkout info
    await page.locator('[data-test="firstName"]').fill('John');
    await page.locator('[data-test="lastName"]').fill('Doe');
    await page.locator('[data-test="postalCode"]').fill('12345');
    await page.locator('[data-test="continue"]').click();
    
    // Verify order overview page
    await expect(page).toHaveURL(/.*checkout-step-two.html/);
    await expect(page.locator('.title')).toHaveText('Checkout: Overview');
    
    // Verify order summary sections
    await expect(page.locator('text=Payment Information')).toBeVisible();
    await expect(page.locator('text=Shipping Information')).toBeVisible();
    await expect(page.locator('text=Price Total')).toBeVisible();
    
    // Verify buttons
    await expect(page.locator('[data-test="cancel"]')).toBeVisible();
    await expect(page.locator('[data-test="finish"]')).toBeVisible();
  });

  test('TC-012: Verify price calculations', async ({ page }) => {
    // Login
    await page.locator('[data-test="username"]').fill(validCredentials.username);
    await page.locator('[data-test="password"]').fill(validCredentials.password);
    await page.locator('[data-test="login-button"]').click();
    
    // Add multiple items with known prices
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click(); // $29.99
    await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click(); // $9.99
    
    // Navigate to checkout
    await page.goto(`${baseUrl}/cart.html`);
    await page.locator('[data-test="checkout"]').click();
    
    // Fill checkout info
    await page.locator('[data-test="firstName"]').fill('John');
    await page.locator('[data-test="lastName"]').fill('Doe');
    await page.locator('[data-test="postalCode"]').fill('12345');
    await page.locator('[data-test="continue"]').click();
    
    // Verify price calculations
    await expect(page.locator('text=Item total: $39.98')).toBeVisible(); // 29.99 + 9.99
    await expect(page.locator('text=Tax: $3.20')).toBeVisible(); // 8% of 39.98
    await expect(page.locator('text=Total: $43.18')).toBeVisible(); // 39.98 + 3.20
  });

  test('TC-016: Verify cart cleared after order', async ({ page }) => {
    // Login
    await page.locator('[data-test="username"]').fill(validCredentials.username);
    await page.locator('[data-test="password"]').fill(validCredentials.password);
    await page.locator('[data-test="login-button"]').click();
    
    // Add item
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    
    // Complete checkout
    await page.goto(`${baseUrl}/cart.html`);
    await page.locator('[data-test="checkout"]').click();
    
    await page.locator('[data-test="firstName"]').fill('John');
    await page.locator('[data-test="lastName"]').fill('Doe');
    await page.locator('[data-test="postalCode"]').fill('12345');
    await page.locator('[data-test="continue"]').click();
    
    await page.locator('[data-test="finish"]').click();
    
    // Navigate back to cart
    await page.goto(`${baseUrl}/cart.html`);
    
    // Verify cart is empty
    await expect(page.locator('.cart_item')).toHaveCount(0);
  });
});
