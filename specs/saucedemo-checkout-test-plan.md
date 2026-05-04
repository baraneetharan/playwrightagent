# Test Plan: Saucedemo Checkout Process
## User Story: SCRUM-101 - E-commerce Checkout Process

**Application URL:** https://www.saucedemo.com  
**Test Credentials:**  
- Username: standard_user  
- Password: secret_sauce  

---

## Test Scope

This test plan covers the complete checkout workflow for the Swag Labs e-commerce application, including cart review, checkout information entry, order overview, order completion, and error handling.

---

## Test Scenarios

### AC1: Cart Review

#### TC-001: View Cart with Multiple Items
**Description:** Verify that a logged-in user can view all items in their cart with complete details

**Steps:**
1. Login with valid credentials (standard_user/secret_sauce)
2. Add at least 2 different products to the cart
3. Click on the shopping cart icon
4. Verify the cart page is displayed

**Expected Results:**
- Cart page loads successfully with title "Your Cart"
- All added items are displayed with:
  - Product name
  - Description
  - Price
  - Quantity
- Total price calculation is correct
- "Continue Shopping" button is visible
- "Checkout" button is visible

**Test Data:**
- Product 1: Sauce Labs Backpack ($29.99)
- Product 2: Sauce Labs Bike Light ($9.99)

---

#### TC-002: View Cart with Single Item
**Description:** Verify cart display when only one item is added

**Steps:**
1. Login with valid credentials
2. Add exactly 1 product to the cart
3. Navigate to cart page

**Expected Results:**
- Single item is displayed correctly with all details
- Total price matches the single item price
- Navigation buttons are visible

---

#### TC-003: Continue Shopping from Cart
**Description:** Verify user can return to products page from cart

**Steps:**
1. Login with valid credentials
2. Add items to cart
3. Navigate to cart page
4. Click "Continue Shopping" button

**Expected Results:**
- User is redirected to the inventory/products page
- Cart items are preserved
- User can add more items

---

### AC2: Checkout Information Entry

#### TC-004: Navigate to Checkout Information Page
**Description:** Verify navigation from cart to checkout information page

**Steps:**
1. Login with valid credentials
2. Add items to cart
3. Navigate to cart page
4. Click "Checkout" button

**Expected Results:**
- User is redirected to checkout information page
- Page title is "Checkout: Your Information"
- Form fields are displayed: First Name, Last Name, Zip/Postal Code
- "Cancel" and "Continue" buttons are visible

---

#### TC-005: Submit Valid Checkout Information
**Description:** Verify successful submission of valid checkout information

**Steps:**
1. Navigate to checkout information page
2. Enter First Name: "John"
3. Enter Last Name: "Doe"
4. Enter Zip/Postal Code: "12345"
5. Click "Continue" button

**Expected Results:**
- User is redirected to checkout overview page
- No error messages are displayed
- Order summary is shown

**Test Data:**
- First Name: John
- Last Name: Doe
- Zip/Postal Code: 12345

---

#### TC-006: Empty First Name Validation
**Description:** Verify validation when First Name is empty

**Steps:**
1. Navigate to checkout information page
2. Leave First Name field empty
3. Enter Last Name: "Doe"
4. Enter Zip/Postal Code: "12345"
5. Click "Continue" button

**Expected Results:**
- Error message is displayed: "Error: First Name is required"
- User remains on checkout information page
- Order does not proceed

---

#### TC-007: Empty Last Name Validation
**Description:** Verify validation when Last Name is empty

**Steps:**
1. Navigate to checkout information page
2. Enter First Name: "John"
3. Leave Last Name field empty
4. Enter Zip/Postal Code: "12345"
5. Click "Continue" button

**Expected Results:**
- Error message is displayed: "Error: Last Name is required"
- User remains on checkout information page
- Order does not proceed

---

#### TC-008: Empty Zip/Postal Code Validation
**Description:** Verify validation when Zip/Postal Code is empty

**Steps:**
1. Navigate to checkout information page
2. Enter First Name: "John"
3. Enter Last Name: "Doe"
4. Leave Zip/Postal Code field empty
5. Click "Continue" button

**Expected Results:**
- Error message is displayed: "Error: Postal Code is required"
- User remains on checkout information page
- Order does not proceed

---

#### TC-009: All Fields Empty Validation
**Description:** Verify validation when all fields are empty

**Steps:**
1. Navigate to checkout information page
2. Leave all fields empty
3. Click "Continue" button

**Expected Results:**
- Error message is displayed indicating required fields
- User remains on checkout information page
- Order does not proceed

---

#### TC-010: Cancel Checkout from Information Page
**Description:** Verify user can cancel checkout from information page

**Steps:**
1. Navigate to checkout information page
2. Click "Cancel" button

**Expected Results:**
- User is redirected to cart page
- Cart items are preserved
- No error messages are displayed

---

### AC3: Order Overview

#### TC-011: View Order Overview
**Description:** Verify order overview page displays complete order summary

**Steps:**
1. Login with valid credentials
2. Add items to cart
3. Navigate to checkout and complete information form
4. Click "Continue" button

**Expected Results:**
- Checkout overview page is displayed with title "Checkout: Overview"
- Order summary includes:
  - List of all items with names and prices
  - Payment information section
  - Shipping information section
  - Subtotal calculation
  - Tax calculation
  - Total amount
- "Cancel" and "Finish" buttons are visible

---

#### TC-012: Verify Price Calculations
**Description:** Verify all price calculations are correct

**Steps:**
1. Add multiple items to cart
2. Complete checkout information
3. Navigate to order overview

**Expected Results:**
- Subtotal equals sum of all item prices
- Tax is calculated correctly (8% of subtotal)
- Total equals subtotal + tax
- All calculations are displayed with 2 decimal places

**Test Data:**
- Item 1: Sauce Labs Backpack ($29.99)
- Item 2: Sauce Labs Bike Light ($9.99)
- Expected Subtotal: $39.98
- Expected Tax (8%): $3.20
- Expected Total: $43.18

---

#### TC-013: Cancel from Order Overview
**Description:** Verify user can cancel checkout from overview page

**Steps:**
1. Navigate to order overview page
2. Click "Cancel" button

**Expected Results:**
- User is redirected to cart page
- Cart items are preserved
- No order is created

---

### AC4: Order Completion

#### TC-014: Complete Order Successfully
**Description:** Verify successful order completion

**Steps:**
1. Login with valid credentials
2. Add items to cart
3. Complete checkout information
4. Navigate to order overview
5. Click "Finish" button

**Expected Results:**
- User is redirected to order confirmation page
- Success message is displayed: "Thank you for your order!"
- Order confirmation details are shown
- "Back Home" button is visible
- Cart is cleared after order completion

---

#### TC-015: Navigate Back Home After Order
**Description:** Verify navigation back to products after order completion

**Steps:**
1. Complete an order successfully
2. Click "Back Home" button

**Expected Results:**
- User is redirected to inventory/products page
- Cart is empty (cart badge shows 0)
- User can start a new shopping session

---

#### TC-016: Verify Cart Cleared After Order
**Description:** Verify cart is cleared after successful order completion

**Steps:**
1. Add items to cart
2. Complete checkout process
3. Navigate to cart page

**Expected Results:**
- Cart is empty
- Message "Your cart is empty" or similar is displayed
- No items are listed in cart

---

### AC5: Error Handling

#### TC-017: Invalid Characters in First Name
**Description:** Verify handling of special characters in First Name

**Steps:**
1. Navigate to checkout information page
2. Enter First Name: "John@#$%"
3. Enter Last Name: "Doe"
4. Enter Zip/Postal Code: "12345"
5. Click "Continue" button

**Expected Results:**
- System accepts or rejects based on validation rules
- Appropriate error message if invalid
- If accepted, order proceeds normally

---

#### TC-018: Invalid Zip/Postal Code Format
**Description:** Verify handling of invalid postal code format

**Steps:**
1. Navigate to checkout information page
2. Enter First Name: "John"
3. Enter Last Name: "Doe"
4. Enter Zip/Postal Code: "ABC"
5. Click "Continue" button

**Expected Results:**
- System accepts or rejects based on validation rules
- Appropriate error message if invalid format
- If accepted, order proceeds normally

---

#### TC-019: Very Long Input in Fields
**Description:** Verify handling of very long text input

**Steps:**
1. Navigate to checkout information page
2. Enter First Name with 100+ characters
3. Enter Last Name with 100+ characters
4. Enter Zip/Postal Code with 100+ characters
5. Click "Continue" button

**Expected Results:**
- System handles long input appropriately
- Either accepts with truncation or shows validation error
- No application crash or error

---

#### TC-020: Checkout with Empty Cart
**Description:** Verify behavior when trying to checkout with empty cart

**Steps:**
1. Login with valid credentials
2. Navigate directly to cart page without adding items
3. Click "Checkout" button

**Expected Results:**
- Either checkout is disabled or
- Error message is displayed indicating cart is empty
- User cannot proceed with checkout

---

### Navigation and Edge Cases

#### TC-021: Browser Back Button Behavior
**Description:** Verify application behavior when using browser back button

**Steps:**
1. Navigate through checkout flow (Cart -> Info -> Overview)
2. Use browser back button to return to previous pages

**Expected Results:**
- Each page loads correctly
- Form data is preserved or cleared appropriately
- No unexpected errors or broken states

---

#### TC-022: Page Refresh During Checkout
**Description:** Verify application behavior when refreshing pages during checkout

**Steps:**
1. Navigate to checkout information page
2. Enter form data
3. Refresh the page

**Expected Results:**
- Page reloads successfully
- Form data may be preserved or cleared (based on application design)
- No unexpected errors

---

#### TC-023: Multiple Add to Cart Actions
**Description:** Verify adding same item multiple times

**Steps:**
1. Login with valid credentials
2. Click "Add to cart" on same product multiple times
3. Navigate to cart

**Expected Results:**
- Either quantity increases for the item OR
- Multiple entries of the same item appear
- Total price is calculated correctly

---

#### TC-024: Remove Item from Cart
**Description:** Verify removing items from cart (if remove button exists)

**Steps:**
1. Add items to cart
2. Navigate to cart page
3. Click remove button on an item (if available)

**Expected Results:**
- Item is removed from cart
- Total price is updated
- Remaining items are still displayed

---

#### TC-025: Logout During Checkout
**Description:** Verify behavior when logging out during checkout process

**Steps:**
1. Add items to cart
2. Navigate to checkout information page
3. Logout from application (if logout is accessible)

**Expected Results:**
- User is logged out
- Cart is cleared or session is terminated
- User cannot access checkout pages without login

---

## UI Element Validation

#### TC-026: Verify All Form Field Labels
**Description:** Verify all form fields have proper labels

**Steps:**
1. Navigate to checkout information page
2. Inspect form fields

**Expected Results:**
- First Name field has label "First Name"
- Last Name field has label "Last Name"
- Zip/Postal Code field has label "Zip/Postal Code"
- Labels are visible and properly associated with fields

---

#### TC-027: Verify Button Text and Functionality
**Description:** Verify all buttons have correct text and are clickable

**Steps:**
1. Navigate through checkout flow
2. Inspect all buttons

**Expected Results:**
- "Checkout" button has correct text and is clickable
- "Continue" button has correct text and is clickable
- "Cancel" button has correct text and is clickable
- "Finish" button has correct text and is clickable
- "Back Home" button has correct text and is clickable
- All buttons respond to clicks

---

#### TC-028: Verify Page Titles
**Description:** Verify correct page titles throughout checkout flow

**Steps:**
1. Navigate through each page in checkout flow
2. Check page title for each

**Expected Results:**
- Cart page: "Your Cart"
- Checkout Info page: "Checkout: Your Information"
- Checkout Overview page: "Checkout: Overview"
- Order Confirmation page: "Checkout: Complete!"

---

## Test Execution Notes

### Pre-conditions
- Application must be accessible at https://www.saucedemo.com
- Test user account must be active (standard_user/secret_sauce)
- Browser should be cleared of cache/cookies before each test

### Test Environment
- Browsers: Chrome, Firefox, Safari (as per technical notes)
- Screen sizes: Desktop and Mobile (for responsiveness testing)

### Priority Levels
- **P0 (Critical):** TC-005, TC-014 (Happy path core functionality)
- **P1 (High):** TC-006, TC-007, TC-008 (Mandatory field validations)
- **P2 (Medium):** TC-001, TC-011, TC-012 (Core feature verification)
- **P3 (Low):** TC-017, TC-018, TC-019 (Edge cases and error handling)

---

## Test Coverage Summary

| Acceptance Criteria | Test Cases | Coverage Status |
|---------------------|------------|-----------------|
| AC1: Cart Review | TC-001, TC-002, TC-003 | ✅ Covered |
| AC2: Checkout Information Entry | TC-004, TC-005, TC-006, TC-007, TC-008, TC-009, TC-010 | ✅ Covered |
| AC3: Order Overview | TC-011, TC-012, TC-013 | ✅ Covered |
| AC4: Order Completion | TC-014, TC-015, TC-016 | ✅ Covered |
| AC5: Error Handling | TC-017, TC-018, TC-019, TC-020 | ✅ Covered |
| Navigation & Edge Cases | TC-021, TC-022, TC-023, TC-024, TC-025 | ✅ Covered |
| UI Validation | TC-026, TC-027, TC-028 | ✅ Covered |

**Total Test Cases:** 28  
**Acceptance Criteria Coverage:** 100% (5/5 ACs covered)
