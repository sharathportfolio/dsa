import { test, expect } from '@playwright/test';
test('home, navigation, search and code switching', async ({ page }) => {
  await page.goto('/');
  await expect(
    page.getByRole('heading', { name: 'Learn. Understand. Recall.' }),
  ).toBeVisible();
  await page.getByRole('button', { name: /Search notes/ }).click();
  await page
    .getByPlaceholder('Search titles, definitions, code...')
    .fill('merge two sorted lists');
  await page
    .getByPlaceholder('Search titles, definitions, code...')
    .press('Enter');
  await expect(page).toHaveURL(/merge-two-sorted-lists/);
  await expect(
    page.getByRole('heading', { name: 'Merge Two Sorted Lists', exact: true }),
  ).toBeVisible();
  await page.getByRole('button', { name: 'Python', exact: true }).click();
  await expect(page.locator('.solutions .codebody')).toContainText(
    'class Solution',
  );
  await page.getByRole('button', { name: 'Brute force', exact: true }).click();
  await expect(page.locator('.metrics')).toContainText('O(N log N)');
  await page
    .locator('.solutions')
    .getByRole('button', { name: 'Fullscreen code' })
    .click();
  await expect(
    page.getByRole('dialog', { name: 'Fullscreen code' }),
  ).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(
    page.getByRole('dialog', { name: 'Fullscreen code' }),
  ).not.toBeVisible();
});
test('theme, reading modes, markdown download and excluded controls', async ({
  page,
}) => {
  await page.goto('/data-structures/linked-list/');
  await page.getByLabel('Theme').selectOption('light');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await page.getByRole('button', { name: 'Quick revision' }).click();
  await expect(page.locator('.quick')).toBeVisible();
  await expect(page.locator('.solutions')).toHaveCount(0);
  await page.getByRole('button', { name: 'Original notes' }).click();
  await expect(page.getByText('Preserved original source.')).toBeVisible();
  await page.getByRole('button', { name: 'Detailed notes' }).click();
  const download = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download MD' }).click();
  expect((await download).suggestedFilename()).toBe('linked-list.md');
  await expect(
    page.getByRole('button', { name: /bookmark|mark solved|flashcards/i }),
  ).toHaveCount(0);
});
test('filter and formula rendering', async ({ page }) => {
  await page.goto('/problems/');
  await page.getByLabel('Difficulty').selectOption('Medium');
  await expect(
    page.getByText('Longest Substring Without Repeating Characters'),
  ).toBeVisible();
  await page.goto('/reference/mathematical-formulas/');
  await expect(page.locator('.katex').first()).toBeVisible();
});
test('offline article navigation after precache', async ({ page, context }) => {
  await page.goto('/');
  await page.evaluate(() =>
    navigator.serviceWorker.ready.then(() => undefined),
  );
  await expect
    .poll(() => page.evaluate(() => !!navigator.serviceWorker.controller), {
      timeout: 30000,
    })
    .toBe(true);
  await context.setOffline(true);
  try {
    await page.goto('/data-structures/linked-list/');
    await expect(
      page.getByRole('heading', { name: 'Linked List', exact: true }),
    ).toBeVisible();
  } finally {
    await context.setOffline(false);
  }
});
