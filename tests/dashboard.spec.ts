import { test, expect } from '@playwright/test';

test.use({
  storageState: 'auth/storageState.json',
});

test('User is already logged in', async ({ page }) => {
  await page.goto('/');

  // Verify login worked without logging in again
  await expect(
    page.getByRole('link', { name: 'Log out' })
  ).toBeVisible();
});
