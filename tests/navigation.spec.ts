import { test, expect } from '@playwright/test';

const routes = [
  '/',
  '/services',
  '/case-studies',
  '/about',
  '/contact',
  '/privacy',
  '/terms',
  '/guarantee',
  '/accessibility',
  '/resources',
  '/contact/thank-you',
];

for (const route of routes) {
  test(`route ${route} renders header and footer`, async ({ page }) => {
    await page.goto(route);
    await expect(page.getByRole('banner')).toBeVisible();
    await expect(page.getByRole('contentinfo')).toBeVisible();
  });
}
