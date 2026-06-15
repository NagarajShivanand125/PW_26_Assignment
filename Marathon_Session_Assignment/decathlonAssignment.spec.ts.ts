import { test, expect } from '@playwright/test';

test('Search product, apply filters, add to cart in Decathlon', async ({ page }) => {

    // 1. Launch Browser & Navigate to URL
    await page.goto('https://www.decathlon.in/');

    // 2. Verify Home Page
    //await expect(page).toHaveURL(/decathlon\.in/);

    // 3. Click Search Icon
    page.locator("//input[@type=\"search\"]`).click();")

    // 4. Verify Search Field
    const searchBox = page.locator('input[type="search"]').first();
    await expect(searchBox).toBeEnabled();

    // 5. Enter Product Name
    await searchBox.fill('shoes');

    // 6. Press Enter
    await searchBox.press('Enter');

    // 7. Capture and Print Page Title
    const pageTitle = await page.title();
    console.log('Page Title:', pageTitle);

    // 8. Verify Page Title
    await expect(page).toHaveTitle("Search | shoes");

    await page.waitForTimeout(2000)
    // 9. Click Running Category Filter
    await page.locator(`[data-test-id="title:Sport"]`).click();
    await page.locator(`[data-test-id=filter-checkbox-sport_pratice_en-Running]`).click();

    // 10. Click Men Gender Filter
    await page.locator(`[data-test-id="title:Gender"]`).click()
    await page.locator (`[data-test-id="filter-checkbox-gender_id_en-MEN"]`).click()

    // 11. Click Shoe Size Filter UK 10.5
    await page.locator(`[data-test-id="title:Size"]`).click()
    await page.locator(`[data-test-id="filter-checkbox-indian_size-UK 10.5 - EU 45"]`).click();

    // 12. Click Sort Option and select the price hig to low
    await page.locator(`[data-test-id="sort-bar-desktop:chevron-down-icon"]`).click();
    await page.locator(`//span[normalize-space()='Price (high → low)']`).click();

    // 13. Click Sort Option and select the price hig to low
    await page.locator("(//div[@data-test-id='product-card:product-card:title'])[2]").click();

    //14. Select the shoe size "UK 10.5 - EU 45" on the product detail page
    await page.locator(`//span[@data-test-id='pdp-size-option-text-6']`).click()

    //Click on the "Add to Cart" button
    await page.locator(`[data-test-id="pdp:add-to-cart-button"]`).click()

    //Click on the cart option
    await page.locator(`[data-test-id="header-desktop:cart-icon"]`).click()

    //Fetch the total cart value
    let shoePrice = await page.locator(`//p[text()='₹2,499']`).innerText()

    //p[@class=font-semibold]
    //Print the total cart amount in the console.
    console.log("price of the shoe is :" + shoePrice)
});