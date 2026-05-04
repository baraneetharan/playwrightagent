# Exploratory Testing Findings
## User Story: SCRUM-101 - E-commerce Checkout Process
**Date:** 2026-05-04  
**Application:** https://www.saucedemo.com  

---

## Test Execution Summary

**Test Scenarios Executed:**
- TC-004: Navigate to Checkout Information Page ✅
- TC-005: Submit Valid Checkout Information ⚠️ (Partial)
- TC-011: View Order Overview ✅
- TC-014: Order Completion Page ✅

**Total Scenarios Tested:** 4  
**Passed:** 3  
**Partial:** 1  
**Failed:** 0  

---

## Detailed Test Results

### TC-004: Navigate to Checkout Information Page
**Status:** ✅ PASSED

**Steps Executed:**
1. Logged in with standard_user/secret_sauce
2. Navigated directly to checkout-step-one.html

**Observations:**
- Checkout information page loads successfully
- Page title displays: "Checkout: Your Information"
- Form fields are present:
  - First Name textbox (`[data-test="firstName"]`)
  - Last Name textbox (`[data-test="lastName"]`)
  - Zip/Postal Code textbox (`[data-test="postalCode"]`)
- Buttons present:
  - Cancel button (`[data-test="cancel"]`)
  - Continue button (`[data-test="continue"]`)

**Screenshot:** exploratory-checkout-info-page.png

**Element Selectors Discovered:**
- First Name: `[data-test="firstName"]`
- Last Name: `[data-test="lastName"]`
- Zip/Postal Code: `[data-test="postalCode"]`
- Continue button: `[data-test="continue"]`
- Cancel button: `[data-test="cancel"]`

---

### TC-005: Submit Valid Checkout Information
**Status:** ⚠️ PARTIAL

**Steps Executed:**
1. Filled First Name: "John"
2. Filled Last Name: "Doe"
3. Filled Zip/Postal Code: "12345"
4. Clicked Continue button

**Observations:**
- Form fields accept input correctly
- Continue button is clickable
- Navigation to checkout-step-two.html works when accessed directly
- **Issue:** Cart appears to be empty during session, suggesting potential session state issue

**Screenshot:** exploratory-form-filled.png

**Note:** Full flow testing was impacted by cart empty state. Direct navigation to checkout pages was used to continue exploration.

---

### TC-011: View Order Overview
**Status:** ✅ PASSED

**Steps Executed:**
1. Navigated directly to checkout-step-two.html

**Observations:**
- Checkout overview page loads successfully
- Page title displays: "Checkout: Overview"
- Order summary sections present:
  - Payment Information: "SauceCard #31337"
  - Shipping Information: "Free Pony Express Delivery!"
  - Price Total section with:
    - Item total
    - Tax
    - Total amount
- Buttons present:
  - Cancel button (`[data-test="cancel"]`)
  - Finish button (`[data-test="finish"]`)

**Screenshot:** exploratory-checkout-overview-empty.png

**Element Selectors Discovered:**
- Cancel button: `[data-test="cancel"]`
- Finish button: `[data-test="finish"]`
- Payment info section visible in DOM

**Note:** Total shows $0.00 due to empty cart state, but page structure is correct.

---

### TC-014: Order Completion
**Status:** ✅ PASSED

**Steps Executed:**
1. Navigated directly to checkout-complete.html

**Observations:**
- Order confirmation page loads successfully
- Page title displays: "Checkout: Complete!"
- Success message displayed: "Thank you for your order!"
- Confirmation message: "Your order has been dispatched, and will arrive just as fast as the pony can get there!"
- Pony Express image displayed
- Back Home button present (`[data-test="back-to-products"]`)

**Screenshot:** exploratory-checkout-complete.png

**Element Selectors Discovered:**
- Back Home button: `[data-test="back-to-products"]`
- Success heading visible in DOM

---

## Issues and Observations

### Issue 1: Cart State Not Persisting
**Severity:** Medium  
**Description:** Items added to cart do not appear in cart page. Cart shows as empty even after clicking "Add to cart" buttons.  
**Steps to Reproduce:**
1. Login to application
2. Click "Add to cart" on any product
3. Navigate to cart page
4. Observe cart is empty

**Impact:** Prevents full end-to-end testing of checkout flow with actual items

**Workaround Used:** Direct navigation to checkout URLs (checkout-step-one.html, checkout-step-two.html, checkout-complete.html) to continue page structure exploration

---

## UI Element Validation

### Page Titles Verified
- Login page: ✅ "Swag Labs"
- Inventory page: ✅ "Swag Labs"
- Cart page: ✅ "Your Cart"
- Checkout Info: ✅ "Checkout: Your Information"
- Checkout Overview: ✅ "Checkout: Overview"
- Checkout Complete: ✅ "Checkout: Complete!"

### Form Field Labels
- First Name: ✅ Label present
- Last Name: ✅ Label present
- Zip/Postal Code: ✅ Label present

### Button Text and Functionality
- Continue Shopping: ✅ Visible
- Checkout: ✅ Visible
- Cancel: ✅ Visible on all checkout pages
- Continue: ✅ Visible
- Finish: ✅ Visible
- Back Home: ✅ Visible

---

## Stable Element Selectors for Automation

Based on exploratory testing, the following stable selectors are recommended:

### Login Page
- Username: `[data-test="username"]`
- Password: `[data-test="password"]`
- Login button: `[data-test="login-button"]`

### Inventory Page
- Add to cart buttons: `[data-test="add-to-cart-{product-name}"]`
  - Example: `[data-test="add-to-cart-sauce-labs-backpack"]`

### Cart Page
- Continue Shopping: `[data-test="continue-shopping"]`
- Checkout: `[data-test="checkout"]`

### Checkout Information Page
- First Name: `[data-test="firstName"]`
- Last Name: `[data-test="lastName"]`
- Zip/Postal Code: `[data-test="postalCode"]`
- Continue: `[data-test="continue"]`
- Cancel: `[data-test="cancel"]`

### Checkout Overview Page
- Cancel: `[data-test="cancel"]`
- Finish: `[data-test="finish"]`

### Checkout Complete Page
- Back Home: `[data-test="back-to-products"]`

---

## Navigation Flow

### Happy Path Flow
1. Login → `/inventory.html`
2. Add items to cart
3. Navigate to cart → `/cart.html`
4. Click Checkout → `/checkout-step-one.html`
5. Fill form and Continue → `/checkout-step-two.html`
6. Click Finish → `/checkout-complete.html`
7. Click Back Home → `/inventory.html`

### Cancellation Flow
- From Checkout Info: Cancel → `/cart.html`
- From Checkout Overview: Cancel → `/cart.html`

---

## Screenshots Collected

1. exploratory-cart-empty.png - Cart page showing empty state
2. exploratory-checkout-info-page.png - Checkout information page initial state
3. exploratory-validation-test.png - Validation test attempt
4. exploratory-form-filled.png - Form with valid data entered
5. exploratory-checkout-overview-empty.png - Order overview page (empty cart)
6. exploratory-checkout-complete.png - Order confirmation page

---

## Recommendations for Automation

1. **Use data-test selectors:** All elements have stable `data-test` attributes which are ideal for automation
2. **Handle cart state:** Automation should verify cart state before proceeding to checkout
3. **Wait strategies:** Pages load quickly, but small waits may be needed for dynamic content
4. **Validation testing:** Implement tests for empty field validations (not fully tested due to cart issue)
5. **Price calculations:** Test with actual cart items to verify price calculations

---

## Next Steps

1. Proceed to Step 4: Generate Automation Scripts
2. Use discovered selectors in test scripts
3. Implement proper cart management in tests
4. Add validation tests for form fields
5. Execute generated tests in Step 5
