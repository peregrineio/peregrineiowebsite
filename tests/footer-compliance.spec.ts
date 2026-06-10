import { test, expect } from '@playwright/test';

test('footer includes all required compliance links and addresses', async ({ page }) => {
  await page.goto('/');
  const footer = page.getByRole('contentinfo');
  await expect(footer.getByRole('link', { name: 'Privacy Policy' })).toBeVisible();
  await expect(footer.getByRole('link', { name: 'Terms of Service' })).toBeVisible();
  await expect(footer.getByRole('link', { name: 'Guarantee Policy' })).toBeVisible();
  await expect(footer.getByRole('link', { name: 'Accessibility' })).toBeVisible();
  await expect(footer.getByRole('button', { name: 'Do Not Sell My Data' })).toBeVisible();
  await expect(footer).toContainText('Aurora, CO Office');
  await expect(footer).toContainText('1919 Taylor St Ste F, Houston, TX 77007');
  await expect(footer).toContainText('Serving Aurora, CO / Denver Metro and Houston, TX');
});
