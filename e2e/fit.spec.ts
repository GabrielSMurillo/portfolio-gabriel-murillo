import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

// The model is never called here: these tests cover the interface with fixed replies.
const post =
  'We need strong Python, Kubernetes and five years of experience in data engineering roles.';
const report = {
  items: [
    {
      requirement: 'strong Python',
      verdict: 'supported',
      reason: 'He uses Python in his current role.',
      sources: [{ title: 'Data & AI Engineer (Production)', href: '/#experience' }],
    },
    {
      requirement: 'five years of experience in data engineering',
      verdict: 'partly',
      reason: 'His data roles started in Oct 2025. The profile does not state total years.',
      sources: [{ title: 'Regional Data Analytics & Workforce Lead', href: '/#experience' }],
    },
    {
      requirement: 'Kubernetes',
      verdict: 'not_shown',
      reason: 'The public profile does not show this.',
      sources: [],
    },
  ],
  dropped: 1,
};

async function compare(page: Page, reply: { status?: number; json: object }) {
  await page.route('**/api/fit', (route) => route.fulfill(reply));
  await page.goto('/fit');
  await page.getByLabel('Job description').fill(post);
  await page.getByRole('button', { name: 'Compare' }).click();
}

test('each requirement shows its verdict and links to the evidence', async ({ page }) => {
  await compare(page, { json: report });
  await expect(page.getByRole('heading', { name: 'Requirement by requirement' })).toBeFocused();
  await expect(page.getByText('1 supported · 1 partly · 1 not shown')).toBeVisible();
  const python = page.getByRole('listitem').filter({ hasText: 'strong Python' });
  await expect(python).toContainText('Supported');
  await expect(python.getByRole('link')).toHaveAttribute('href', '/#experience');
  const gap = page.getByRole('listitem').filter({ hasText: 'Kubernetes' });
  await expect(gap).toContainText('Not shown');
  await expect(gap.getByRole('link')).toHaveCount(0);
  await expect(page.getByText('1 requirement was left out')).toBeVisible();
});

test('a failed comparison keeps the pasted text', async ({ page }) => {
  await compare(page, { status: 503, json: { error: 'The tool is busy.' } });
  await expect(page.locator('main').getByRole('alert')).toContainText('busy');
  await expect(page.getByLabel('Job description')).toHaveValue(post);
});

test('a text without requirements says so', async ({ page }) => {
  await compare(page, { json: { items: [], dropped: 0 } });
  await expect(page.getByRole('heading', { name: 'No requirements found' })).toBeVisible();
});

test('a text that is too short is not sent', async ({ page, request }) => {
  await page.goto('/fit');
  await page.getByLabel('Job description').fill('Python');
  await page.getByRole('button', { name: 'Compare' }).click();
  await expect(page.locator('main').getByRole('alert')).toContainText('full job description');
  // With no key configured the server answers 503 before it reads the text.
  const response = await request.post('/api/fit', { data: { post: 'Python' } });
  expect([400, 503]).toContain(response.status());
});

test('contact section leads to the comparison', async ({ page }) => {
  await page.goto('/#contact');
  await page.getByRole('link', { name: 'Compare a job description with my profile' }).click();
  await expect(page).toHaveURL(/\/fit$/);
});

for (const colorScheme of ['light', 'dark'] as const) {
  test(`results are accessible and fit a phone in ${colorScheme} mode`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 568 });
    await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
    await compare(page, { json: report });
    await expect(page.getByRole('heading', { name: 'Requirement by requirement' })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      320
    );
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations.map((v) => v.id)).toEqual([]);
  });
}
