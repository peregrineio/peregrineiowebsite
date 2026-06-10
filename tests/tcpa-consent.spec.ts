import { test, expect } from '@playwright/test';

test('TCPA consent gates the contact form submit button', async ({ page }) => {
  await page.goto('/contact');
  const submit = page.getByRole('button', { name: /Send my project inquiry/i });
  await expect(submit).toBeDisabled();

  const checkbox = page.locator('#tcpa-consent');
  await checkbox.check();
  await expect(submit).toBeEnabled();

  await checkbox.uncheck();
  await expect(submit).toBeDisabled();
});
