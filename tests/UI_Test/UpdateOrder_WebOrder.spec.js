import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('http://secure.smartbearsoftware.com/samples/TestComplete11/WebOrders/Login.aspx?ReturnUrl=%2fsamples%2fTestComplete11%2fWebOrders%2fDefault.aspx');
  await page.getByRole('textbox', { name: 'Username:' }).click();
  await page.getByRole('textbox', { name: 'Username:' }).fill('Tester');
  await page.getByRole('textbox', { name: 'Username:' }).click();
  await page.getByRole('textbox', { name: 'Password:' }).fill('test');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByRole('row', { name: 'Paul Brown ScreenSaver 2 03/12/2010 5, Ringer Street Las Vegas, NV US 748 MasterCard 123456789012 02/07 Edit', exact: true }).getByRole('button').click();
  await page.locator('#ctl00_MainContent_fmwOrder_txtQuantity').click();
  await page.locator('#ctl00_MainContent_fmwOrder_txtQuantity').fill('3');
  await page.locator('#ctl00_MainContent_fmwOrder_txtName').click();
  await page.locator('#ctl00_MainContent_fmwOrder_txtName').fill('Sairam');
  await page.getByRole('link', { name: 'Update' }).click();
  await expect(page.locator('#ctl00_MainContent_orderGrid')).toContainText('Sairam');
  await page.getByRole('link', { name: 'Logout' }).click();
  await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
});