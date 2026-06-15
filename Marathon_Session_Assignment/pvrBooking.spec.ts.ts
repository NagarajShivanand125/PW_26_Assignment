import test from '@playwright/test';

//launch PVR website
test('PVR Booking', async ({ page }) => {
await page.goto('https://www.pvrcinemas.com/');
    
//selecting the movie

await page.locator(`//span[text()='Select Movie']`).click()

await page.locator(`//li[@class='p-dropdown-item']/span[text()='OBSESSION']`).click()

//selecting the date
await page.locator(`//li[@class='p-dropdown-item']/span[text()='Today']`).click()

//selecting the cinema 
await page.locator(`//li[@class='p-dropdown-item']/span[text()='PVR Orion Mall, Dr Rajkumar Road']`).click()

//selecting the time
await page.locator(`//li[@class='p-dropdown-item']//span[text()='10:30 PM']`).click()

//clicking Book
await page.locator(`//button[@aria-label="Submit"]`).click()

await page.waitForTimeout(2000)
await page.getByRole('button',{name: 'Accept'} ).click()

await page.waitForTimeout(2000)
await page.getByRole('button',{name: 'Accept'} ).click()  

await page.waitForTimeout(3000)

await page.locator(`//span[contains(@id,'E:16')]`).click()

await page.waitForTimeout(2000)
await page.getByRole ('button',{name : 'Proceed'}).click()

//skip add pop up
await page.waitForTimeout(3000)
await page.getByRole('button',{name : 'Skip & Proceed'}).click()

await page.waitForTimeout(2000)

const moviePriceText = await page.locator("//h6[text()='Grand Total']/following-sibling::h6/span").textContent();

console.log(`Total movie price is: ${moviePriceText}`);

   })
 