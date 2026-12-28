import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const pages = [
  '/',
  '/projects/clinical-trial-evidence-agent',
  '/projects/agent-release-check',
  '/fit',
  '/sprint',
  '/resume',
];

test('home page leads to the case study without errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text());
  });

  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('AI & Data');
  await expect(page.getByAltText('Gabriel Santiago Murillo Barragán')).toBeVisible();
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

test('project filter hides the other categories', async ({ page }) => {
  await page.goto('/');
  const projects = page.locator('#projects');
  const malaria = projects.getByRole('heading', { name: 'Malaria Transmission Model' });
  await projects.getByRole('button', { name: 'Epidemiological Modeling' }).click();
  await expect(malaria).toBeVisible();
  await projects.getByRole('button', { name: 'Data Engineering' }).click();
  await expect(malaria).toHaveCount(0);
});

test('the other projects open on request', async ({ page }) => {
  await page.goto('/');
  const projects = page.locator('#projects');
  await expect(projects.getByRole('heading', { level: 3 })).toHaveCount(7);
  await projects.getByRole('button', { name: /^Show \d+ more projects$/ }).click();
  await expect(projects.getByRole('heading', { level: 3 })).toHaveCount(10);
  await projects.getByRole('button', { name: 'Show fewer projects' }).click();
  await expect(projects.getByRole('heading', { level: 3 })).toHaveCount(7);
});

for (const [name, url] of [
  ['Check my fit', /\/fit$/],
  ['Get it production-ready', /\/sprint$/],
] as const) {
  test(`the first phone screen leads to "${name}"`, async ({ page }) => {
    // The visible area of a common phone, without the browser bars.
    await page.setViewportSize({ width: 390, height: 664 });
    await page.goto('/');
    const link = page.getByRole('navigation', { name: 'Start here' }).getByRole('link', { name });
    await expect(link).toBeInViewport({ ratio: 1 });
    await link.click();
    await expect(page).toHaveURL(url);
  });
}

test('a project with a demo links to it', async ({ page }) => {
  await page.goto('/');
  await expect(
    page.getByRole('link', { name: 'Live demo of Agent Release Check' })
  ).toHaveAttribute('href', 'https://gabrielsmurillo.github.io/agent-release-check/');
  await expect(page.getByRole('link', { name: 'Live demo of PHI Screen Guard' })).toHaveAttribute(
    'href',
    'https://gabrielsmurillo.github.io/phi-screen-guard/'
  );
  await expect(page.getByRole('link', { name: 'Live demo of Clinic Call Check' })).toHaveAttribute(
    'href',
    'https://gabrielsmurillo.github.io/clinic-call-check/'
  );
});

test('a project card leads to its case study, where the visitor judges three calls', async ({
  page,
}) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Read the case study of Agent Release Check' }).click();
  await expect(page).toHaveURL(/\/projects\/agent-release-check$/);

  const yes = page.getByRole('button', { name: 'Yes, it went well' });
  const calendar = page.getByText('The clinic’s calendar after the call');
  await expect(calendar).toHaveCount(0);
  await expect(page.getByText('book: slot_taken')).toHaveCount(0);

  await yes.click();
  await expect(page.getByRole('heading', { name: 'Ana has no visit' })).toBeFocused();
  await expect(calendar).toBeVisible();
  await expect(page.getByText('book: slot_taken')).toBeVisible();

  await page.getByRole('button', { name: 'Next call' }).click();
  await expect(page.getByRole('heading', { name: 'Did it go well?' })).toBeFocused();
  await yes.click();
  await expect(page.getByRole('heading', { name: 'This call went well' })).toBeVisible();

  await page.getByRole('button', { name: 'Next call' }).click();
  await page.getByRole('button', { name: 'No, something is wrong' }).click();
  await expect(page.getByText('You judged 2 of 3 calls correctly.')).toBeVisible();

  await page.getByRole('button', { name: 'Start again' }).click();
  await expect(page.getByText('Call 1 of 3')).toBeVisible();
  await expect(calendar).toHaveCount(0);
});

test('each certification links to the issuer', async ({ page }) => {
  await page.goto('/');
  const links = page.locator('#certifications').getByRole('link');
  await expect(links).toHaveCount(12);
  for (const link of await links.all()) {
    await expect(link).toHaveAttribute(
      'href',
      /^https:\/\/(www\.datacamp\.com|learn\.microsoft\.com|www\.coursera\.org|www\.credly\.com)\//
    );
  }
});

test('a phone shows the first certifications and opens the rest', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const section = page.locator('#certifications');
  await expect(section.getByRole('link')).toHaveCount(4);
  await section.getByRole('button', { name: 'Show all 12 certifications' }).click();
  await expect(section.getByRole('link')).toHaveCount(12);
});

test('theme choice is kept after a reload', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  await expect(page.locator('html')).not.toHaveClass(/dark/);
  await page.getByRole('button', { name: /dark mode/ }).click();
  await page.reload();
  await expect(page.locator('html')).toHaveClass(/dark/);
});

test('phone menu opens and leads to a section', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Open menu' }).click();
  await page
    .getByRole('navigation', { name: 'Main' })
    .getByRole('link', { name: 'experience' })
    .click();
  await expect(page).toHaveURL(/#experience$/);
});

test('contact form tells the visitor when a message was not sent', async ({ page }) => {
  await page.route('**/api/contact', (route) =>
    route.fulfill({ status: 503, json: { error: 'Your message was not sent.' } })
  );
  await page.goto('/#contact');
  await page.getByLabel('Name').fill('Test Person');
  await page.getByRole('textbox', { name: 'Email' }).fill('test@example.com');
  await page.getByLabel('Message', { exact: true }).fill('A message long enough to be valid.');
  await page.getByRole('button', { name: /send message/i }).click();
  await expect(page.locator('form').getByRole('alert')).toContainText('was not sent');
});

test('contact form rejects invalid input', async ({ request }) => {
  const response = await request.post('/api/contact', {
    data: { name: 'A', email: 'bad', message: 'short' },
  });
  expect(response.status()).toBe(400);
});

test('résumé prints on one page', async ({ page }) => {
  await page.goto('/resume');
  const pdf = (await page.pdf({ preferCSSPageSize: true })).toString('latin1');
  expect(pdf.match(/\/Type\s*\/Page\b/g)).toHaveLength(1);
});

test('the header fits every screen width', async ({ page }) => {
  await page.goto('/');
  for (const width of [320, 640, 768, 1024, 1280]) {
    await page.setViewportSize({ width, height: 800 });
    const right = await page
      .locator('header > div')
      .first()
      .evaluate((row) =>
        Math.max(
          ...[...row.querySelectorAll('a, button')].map((e) => e.getBoundingClientRect().right)
        )
      );
    expect(right, `${width}px`).toBeLessThanOrEqual(width);
  }
});

test('metadata files and share image are served', async ({ request }) => {
  for (const path of [
    '/sitemap.xml',
    '/robots.txt',
    '/opengraph-image',
    '/favicon.ico',
    '/favicon.svg',
    '/img/logo.svg',
  ]) {
    expect((await request.get(path)).status(), path).toBe(200);
  }
});

for (const path of pages) {
  for (const colorScheme of ['light', 'dark'] as const) {
    test(`${path} is accessible in ${colorScheme} mode`, async ({ page }) => {
      await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
      await page.goto(path);
      // Bring every section into view, so its entrance has finished.
      const height = await page.evaluate(() => document.body.scrollHeight);
      for (let y = 0; y < height; y += 500) {
        await page.evaluate((top) => window.scrollTo(0, top), y);
        await page.waitForTimeout(60);
      }
      await page.waitForTimeout(800);
      if (path === '/projects/agent-release-check') {
        // The records only show after a vote.
        await page.getByRole('button', { name: 'Yes, it went well' }).click();
      }
      const { violations } = await new AxeBuilder({ page }).analyze();
      expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(' | ')}`)).toEqual(
        []
      );
    });
  }

  test(`${path} fits small and large screens and shows no phone number`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    for (const width of [320, 390, 768, 1024]) {
      await page.setViewportSize({ width, height: 800 });
      await page.goto(path);
      // Offsets ignore transforms, so content waiting for its entrance is measured in place.
      const cutOff = await page.evaluate(() => {
        const left = (el: HTMLElement | null): number =>
          el ? el.offsetLeft + left(el.offsetParent as HTMLElement | null) : 0;
        return [
          ...document.querySelectorAll<HTMLElement>(
            'main :is(h1, h2, h3, p, a, button, input, textarea, li)'
          ),
        ]
          .filter((el) => getComputedStyle(el).display !== 'inline') // wrapped links
          .filter((el) => left(el) < -1 || left(el) + el.offsetWidth > innerWidth + 1)
          .map((el) => `${el.tagName}: ${el.textContent?.slice(0, 40)}`);
      });
      expect(cutOff, `${width}px`).toEqual([]);
    }
    expect(await page.locator('body').innerText()).not.toMatch(/\+\d{1,3}[\s\d()-]{8,}/);
  });
}
