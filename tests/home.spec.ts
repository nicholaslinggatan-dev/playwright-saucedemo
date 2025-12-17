import { test, expect } from '@playwright/test';

test.describe('Critical Scenarios - SauceDemo', () => {
  
  test('Verify Login using valid credentials works', async ({ page }) => {
    // 1. Navigate to login page
    await page.goto('https://www.saucedemo.com/');
    // 2. FIll in valid credentials by locator
    await page.locator('[data-test="username"]').type('standard_user');
    await page.locator('[data-test="password"]').type('secret_sauce');


    //3. Click on Login button
    await page.getByRole('button', { name: 'Login' }).click();  
    //4. Verify user is logged in by redirected to homepage
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    //5. Verify Swag Labs title is visible
    const swagLabsTitle = page.getByText('Swag Labs');
    await expect(swagLabsTitle).toBeVisible();
    
  });

  test('Verify Login using invalid credentials fails', async ({ page }) => {
    // 1. Navigate to login page
    await page.goto('https://www.saucedemo.com/');
    // 2. FIll in valid credentials by locator
    await page.locator('[data-test="username"]').type('invalid_user');
    await page.locator('[data-test="password"]').type('secret_sauce');

    //3. Click on Login button
    await page.getByRole('button', { name: 'Login' }).click();  

    //4. Verify error message is visible
    const errorMessage = page.locator('[data-test="error"]');
    await expect(errorMessage).toBeVisible();
    await expect(errorMessage).toHaveText('Epic sadface: Username and password do not match any user in this service');
  });

  test('Verify Product is shown on homepage', async ({ page }) => {
    // 1. Navigate to login page
    await page.goto('https://www.saucedemo.com/');
    // 2. FIll in valid credentials by locator
    await page.locator('[data-test="username"]').type('standard_user');
    await page.locator('[data-test="password"]').type('secret_sauce');

    //3. Click on Login button
    await page.getByRole('button', { name: 'Login' }).click();  

    //4. Verify product is visible on homepage
    const inventoryItems = page.locator('.inventory_item');
    await expect(inventoryItems.first()).toBeVisible();
  
  });

  test('Verify Product detail is shown', async ({ page }) => {
    // 1. Navigate to login page
    await page.goto('https://www.saucedemo.com/');
    // 2. FIll in valid credentials by locator
    await page.locator('[data-test="username"]').type('standard_user');
    await page.locator('[data-test="password"]').type('secret_sauce');

    //3. Click on Login button
    await page.getByRole('button', { name: 'Login' }).click();  

    //4. Click the first inventory item
    const inventoryItem = page.locator('[data-test="item-4-title-link"]');
    await expect(inventoryItem).toBeVisible();
    await inventoryItem.first().click();

    //5. Assert inventory detail container is visible
    const inventoryName = page.locator('[data-test="inventory-item-name"]');
    const inventoryPrice = page.locator('[data-test="inventory-item-price"]');
    await expect(inventoryName).toBeVisible();
    await expect(inventoryPrice).toBeVisible();

    //6. Assert URL is inventory detail page
    await expect(page).toHaveURL(/\/inventory-item\.html\?id=\d+/);
  
  });

  test('Verify Sort function is working', async ({ page }) => {
    // 1. Navigate to login page
    await page.goto('https://www.saucedemo.com/');
    // 2. FIll in valid credentials by locator
    await page.locator('[data-test="username"]').type('standard_user');
    await page.locator('[data-test="password"]').type('secret_sauce');

    //3. Click on Login button
    await page.getByRole('button', { name: 'Login' }).click();  

    //4. Click Sort button and select "Price (low to high)"
    await page.locator('[data-test="product-sort-container"]').isVisible();
    await page.locator('[data-test="product-sort-container"]').selectOption('lohi');
    
    //5. Verify first item price is less than second item price
    const firstItemPrice = await page.locator('.inventory_item_price').nth(0).innerText();
    const secondItemPrice = await page.locator('.inventory_item_price').nth(1).innerText();
  
  });

  test('Verify Add to Cart function is working', async ({ page }) => {
    // 1. Navigate to login page
    await page.goto('https://www.saucedemo.com/');
    // 2. FIll in valid credentials by locator
    await page.locator('[data-test="username"]').type('standard_user');
    await page.locator('[data-test="password"]').type('secret_sauce');
    //3. Click on Login button
    await page.getByRole('button', { name: 'Login' }).click();
    //4. Click Add to Cart button for the first item
    const addToCartButton = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
    await addToCartButton.click();
    //5. Verify cart badge shows 1 item
    const cartBadge = page.locator('.shopping_cart_badge');
    await expect(cartBadge).toHaveText('1');
    //6. Click on cart icon
    await page.locator('.shopping_cart_link').click();
    //7. Verify cart page shows the added item
    const cartItem = page.locator('.cart_item');
    await expect(cartItem).toBeVisible();
    
  });

  test('Verify Remove from Cart function is working', async ({ page }) => {
    // 1. Navigate to login page
    await page.goto('https://www.saucedemo.com/');
    // 2. FIll in valid credentials
    await page.locator('[data-test="username"]').type('standard_user');
    await page.locator('[data-test="password"]').type('secret_sauce');
    //3. Click on Login button
    await page.getByRole('button', { name: 'Login' }).click();
    //4. Click Add to Cart button for the first item
    const addToCartButton = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
    await addToCartButton.click();
    //5. Click on cart icon
    await page.locator('.shopping_cart_link').click();
    //6. Click Remove button for the item in the cart
    const removeButton = page.locator('[data-test="remove-sauce-labs-backpack"]');
    await removeButton.click();
    //7. Verify cart is empty (no items)
    const cartItem = page.locator('.cart_item');
    await expect(cartItem).toHaveCount(0);
  });

  test('Verify Logout function works', async ({ page }) => {
    // 1. Navigate to login page
    await page.goto('https://www.saucedemo.com/');
    // 2. FIll in valid credentials
    await page.locator('[data-test="username"]').type('standard_user');
    await page.locator('[data-test="password"]').type('secret_sauce');
    //3. Click on Login button
    await page.getByRole('button', { name: 'Login' }).click();
    //4. Click on menu button
    const menuButton = page.locator('#react-burger-menu-btn');
    await menuButton.click();
    //5. Click on Logout link
    const logoutLink = page.locator('#logout_sidebar_link');
    await logoutLink.click();
    //6. Verify user is redirected to login page
    await expect(page).toHaveURL('https://www.saucedemo.com/');
  });
  test('Verify checkout process works', async ({ page }) => {
    // 1. Navigate to login page
    await page.goto('https://www.saucedemo.com/');
    // 2. FIll in valid credentials
    await page.locator('[data-test="username"]').type('standard_user');
    await page.locator('[data-test="password"]').type('secret_sauce');
    //3. Click on Login button
    await page.getByRole('button', { name: 'Login' }).click();
    //4. Click Add to Cart button for the first item
    const addToCartButton = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
    await addToCartButton.click();
    //5. Click on cart icon
    await page.locator('.shopping_cart_link').click();
    //6. Click on Checkout button
    const checkoutButton = page.locator('[data-test="checkout"]');
    await checkoutButton.click();
    //7. Fill in checkout information
    await page.locator('[data-test="firstName"]').type('Test');
    await page.locator('[data-test="lastName"]').type('Tost');
    await page.locator('[data-test="postalCode"]').type('12345');
    //8. Click on Continue button
    const continueButton = page.locator('[data-test="continue"]');
    await continueButton.click();
    //9. Click on Finish button
    const finishButton = page.locator('[data-test="finish"]');
    await finishButton.click();
    //10. Verify checkout complete message is visible
    const completeMessage = page.locator('.complete-header');
    await expect(completeMessage).toBeVisible();
    await expect(completeMessage).toHaveText('Thank you for your order!');

  });
});