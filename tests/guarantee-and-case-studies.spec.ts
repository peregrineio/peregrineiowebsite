import { test, expect } from '@playwright/test';

test('services page surfaces guarantee conditions and links to /guarantee', async ({ page }) => {
  await page.goto('/services');
  await expect(page.getByText("If we don't deliver, you don't pay.")).toBeVisible();
  await expect(page.getByText("Eligibility & exclusions")).toBeVisible();
  await expect(page.getByRole('link', { name: /Read full guarantee terms/i })).toBeVisible();
});

test('case studies page shows footnoted metrics and results-may-vary disclosure', async ({ page }) => {
  await page.goto('/case-studies');
  const supers = page.locator('main sup');
  expect(await supers.count()).toBeGreaterThan(0);
  await expect(page.getByText('Results may vary.')).toBeVisible();
});
