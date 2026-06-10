import { test, expect } from '@playwright/test';

const routes = ['/', '/services', '/case-studies', '/about', '/contact', '/privacy', '/terms', '/guarantee', '/accessibility', '/resources'];

for (const route of routes) {
  test(`route ${route} has skip-to-content link and no images missing alt`, async ({ page }) => {
    await page.goto(route);
    const skip = page.locator('a[href="#main-content"]');
    await expect(skip).toHaveCount(1);

    const imagesMissingAlt = await page.locator('img:not([alt])').count();
    expect(imagesMissingAlt).toBe(0);
  });
}
