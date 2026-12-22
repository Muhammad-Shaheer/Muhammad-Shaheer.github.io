const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ page }) => { await page.goto('/'); });

test('title and name', async ({ page }) => {
  await expect(page).toHaveTitle(/Muhammad Shaheer/);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Muhammad Shaheer');
});

test('experience and skills', async ({ page }) => {
  await expect(page.locator('.role')).toHaveCount(4);
  await expect(page.locator('#skills')).toContainText('TestRail');
});

test('navigation links point to real sections', async ({ page }) => {
  for (const link of await page.locator('.nav a').all()) {
    await expect(page.locator(await link.getAttribute('href'))).toBeVisible();
  }
});

test('contact links', async ({ page }) => {
  await expect(page.locator('a[href="mailto:shaheers35@gmail.com"]').first()).toBeVisible();
  await expect(page.locator('a[href*="linkedin.com/in/mshaheer11"]')).toBeVisible();
});

test('no sideways scrolling', async ({ page }) => {
  const extra = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(extra).toBeLessThanOrEqual(0);
});
