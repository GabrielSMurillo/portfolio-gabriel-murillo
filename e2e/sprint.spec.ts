import { expect, test } from '@playwright/test';

test('contact section leads to the sprint and its form is about the sprint', async ({ page }) => {
  let sent: { projectType?: string } = {};
  await page.route('**/api/contact', (route) => {
    sent = route.request().postDataJSON();
    return route.fulfill({ json: { success: true } });
  });
  await page.goto('/#contact');
  await page.getByRole('link', { name: 'See the three-week readiness sprint' }).click();
  await expect(page).toHaveURL(/\/sprint$/);
  await expect(page.getByText('We agree on the scope and price before starting')).toBeVisible();
  await expect(page.locator('main')).not.toContainText(/\$\s?\d|USD|fixed.price/i);

  await page.getByRole('link', { name: 'Ask for a free call' }).click();
  await page.getByLabel('Name').fill('Test Person');
  await page.getByRole('textbox', { name: 'Email' }).fill('test@example.com');
  await page.getByLabel('Message', { exact: true }).fill('Our agent books visits for a clinic.');
  await page.getByRole('button', { name: /send message/i }).click();
  await expect(page.getByRole('heading', { name: 'Message sent' })).toBeVisible();
  expect(sent.projectType).toBe('Agent Production Readiness Sprint');
});
