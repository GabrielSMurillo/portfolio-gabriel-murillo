import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

// The model is never called here: these tests cover the interface with fixed replies.
async function mockAssistant(page: Page, reply: { status?: number; json: object }) {
  await page.route('**/api/chat', (route) =>
    route.request().method() === 'GET'
      ? route.fulfill({ json: { enabled: true } })
      : route.fulfill(reply)
  );
}

const answer = {
  answer: 'He co-develops an internal multi-agent platform with Google ADK.',
  sources: [{ title: 'Data & AI Engineer (Production)', href: '/#experience' }],
};

test('assistant answers a question and links to its source', async ({ page }) => {
  await mockAssistant(page, { json: answer });
  await page.goto('/');
  await page.getByRole('button', { name: 'Ask about my work' }).click();
  await expect(page.getByLabel('Your question')).toBeFocused();
  await page.getByRole('button', { name: 'What has he shipped to production?' }).click();
  await expect(page.getByRole('log')).toContainText(answer.answer);
  await page.getByRole('log').getByRole('link', { name: answer.sources[0].title }).click();
  await expect(page).toHaveURL(/#experience$/);
  await page.getByLabel('Your question').press('Escape');
  await expect(page.getByRole('log')).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Ask about my work' })).toBeFocused();
});

test('assistant gives the question back when it fails', async ({ page }) => {
  await mockAssistant(page, { status: 503, json: { error: 'The assistant is busy.' } });
  await page.goto('/');
  await page.getByRole('button', { name: 'Ask about my work' }).click();
  await page.getByLabel('Your question').fill('Does he know dbt?');
  await page.getByLabel('Your question').press('Enter');
  await expect(page.getByRole('alert').filter({ hasText: 'busy' })).toBeVisible();
  await expect(page.getByLabel('Your question')).toHaveValue('Does he know dbt?');
});

test('assistant stays hidden when it is not configured', async ({ page }) => {
  await page.route('**/api/chat', (route) => route.fulfill({ json: { enabled: false } }));
  const checked = page.waitForResponse('**/api/chat');
  await page.goto('/');
  await checked;
  await expect(page.getByRole('button', { name: 'Ask about my work' })).toHaveCount(0);
});

for (const colorScheme of ['light', 'dark'] as const) {
  test(`open assistant is accessible on a phone in ${colorScheme} mode`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 568 });
    await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
    await mockAssistant(page, { json: answer });
    await page.goto('/');
    await page.getByRole('button', { name: 'Ask about my work' }).click();
    await page.getByLabel('Your question').fill('What does he do?');
    await page.getByLabel('Your question').press('Enter');
    await expect(page.getByRole('log')).toContainText(answer.answer);
    const panel = (await page.locator('#assistant-panel').boundingBox())!;
    expect(panel.x).toBeGreaterThanOrEqual(0);
    expect(panel.y).toBeGreaterThanOrEqual(0);
    expect(panel.x + panel.width).toBeLessThanOrEqual(320);
    await page.waitForTimeout(800); // entrance animation
    const { violations } = await new AxeBuilder({ page })
      .include('aside[aria-label="Portfolio assistant"]')
      .analyze();
    expect(violations.map((v) => v.id)).toEqual([]);
  });
}
