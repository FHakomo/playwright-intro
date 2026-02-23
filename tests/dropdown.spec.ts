import { test, expect } from '@playwright/test';

test('Drop down test all checks', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/dropdown');

    const dropdown = page.locator('#dropdown');
    await dropdown.click();
    dropdown.selectOption('1');
    await expect(dropdown).toHaveValue('1');
    await dropdown.click();
    dropdown.selectOption('2');
    await expect(dropdown).toHaveValue('2');

});

test('Drop down check test for option1', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/dropdown');

    const dropdown = page.locator('#dropdown');
    await dropdown.click();
    dropdown.selectOption('1');
    await expect(dropdown).toHaveValue('1');
    const selectedOption = dropdown.locator('option:selected');
    await expect(selectedOption).toHaveText('Option 1');

});