import { test, expect } from '@playwright/test';

test('cookie banner appears on first visit and dismisses after Reject', async ({ page, context }) => {
  await context.clearCookies();
  await page.goto('/');
  const reject = page.getByRole('button', { name: /Reject non-essential/i });
  await expect(reject).toBeVisible();
  await reject.click();
  await expect(reject).toBeHidden();

  const cookies = await context.cookies();
  const consent = cookies.find((c) => c.name === 'pio_consent');
  expect(consent).toBeTruthy();
  const value = consent ? JSON.parse(decodeURIComponent(consent.value)) : null;
  expect(value).toMatchObject({ analytics: false, marketing: false, necessary: true });

  await page.reload();
  await expect(page.getByRole('button', { name: /Reject non-essential/i })).toHaveCount(0);
});

test('GPC locks analytics and marketing toggles', async ({ page, context }) => {
  await context.clearCookies();
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'globalPrivacyControl', { value: true, configurable: true });
  });
  await page.goto('/');
  await page.getByRole('button', { name: /Customize/i }).click();
  const switches = page.getByRole('switch', { name: /Toggle Analytics|Toggle Marketing/i });
  const count = await switches.count();
  expect(count).toBeGreaterThanOrEqual(2);
  for (let i = 0; i < count; i++) {
    await expect(switches.nth(i)).toBeDisabled();
  }
});
