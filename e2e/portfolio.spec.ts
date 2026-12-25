import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const pages = ['/', '/projects/clinical-trial-evidence-agent', '/resume'];

test('home page leads to the case study without errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text());
  });

  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('LLM agents');
  await page.getByRole('link', { name: 'Read the case study' }).first().click();
  await expect(page.getByRole('heading', { name: 'Known limits' })).toBeVisible();
  expect(errors).toEqual([]);
});

test('each scenario shows where the recorded run stopped', async ({ page }) => {
  await page.goto('/');
  const stopped = page.locator('[data-state="stopped"]');
  const cases: [string, string | null][] = [
    ['The request contains personal data', 'Access and privacy'],
    ['Someone tries to hijack the agent', 'Access and privacy'],
    ['The request would cost too much', 'Cost limit'],
    ['The patient does not qualify', null],
    ['The patient qualifies', null],
    ['The answer cites a made-up study', 'Source check'],
  ];
  for (const [label, step] of cases) {
    await page.getByRole('radio', { name: label }).check();
    if (step) await expect(stopped).toContainText(step);
    else await expect(stopped).toHaveCount(0);
  }
});

test('résumé prints on one page', async ({ page }) => {
  await page.goto('/resume');
  const pdf = (await page.pdf({ preferCSSPageSize: true })).toString('latin1');
  expect(pdf.match(/\/Type\s*\/Page\b/g)).toHaveLength(1);
});

test('metadata files and share image are served', async ({ request }) => {
  for (const path of ['/sitemap.xml', '/robots.txt', '/opengraph-image', '/favicon.ico']) {
    expect((await request.get(path)).status(), path).toBe(200);
  }
});

for (const path of pages) {
  for (const colorScheme of ['light', 'dark'] as const) {
    test(`${path} is accessible in ${colorScheme} mode`, async ({ page }) => {
      await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
      await page.goto(path);
      const { violations } = await new AxeBuilder({ page }).analyze();
      expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(' | ')}`)).toEqual(
        [],
      );
    });
  }

  test(`${path} fits small and large screens`, async ({ page }) => {
    for (const width of [320, 390, 768, 1024]) {
      await page.setViewportSize({ width, height: 800 });
      await page.goto(path);
      const overflow = await page.evaluate(
        () => document.body.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow, `${width}px`).toBeLessThanOrEqual(0);
    }
  });

  test(`${path} shows no phone number`, async ({ page }) => {
    await page.goto(path);
    expect(await page.locator('body').innerText()).not.toMatch(/\+\d{1,3}[\s\d()-]{8,}/);
  });
}
