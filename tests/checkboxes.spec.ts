import { test, expect } from '@playwright/test';

test('Check checkbox1 and 2 to be true', async ({ page }) => {

await page.goto('https://the-internet.herokuapp.com/checkboxes');

const checkbox1 = page.locator('xpath=//*[@id="checkboxes"]/input[1]');
const checkbox2 = page.locator('xpath=//*[@id="checkboxes"]/input[2]')
await checkbox1.click();

await checkbox2.click();

await checkbox2.click();

await expect(checkbox1).toBeChecked();

await expect(checkbox2).toBeChecked();

});

test('Check checkbox1 and 2 to be false', async ({ page }) => {

await page.goto('https://the-internet.herokuapp.com/checkboxes');

const checkbox1 = page.locator('xpath=//*[@id="checkboxes"]/input[1]');
const checkbox2 = page.locator('xpath=//*[@id="checkboxes"]/input[2]')
await checkbox1.click();

await checkbox1.click();

await checkbox2.click();

await !expect(checkbox1).not.toBeChecked();

await !expect(checkbox2).not.toBeChecked();

});