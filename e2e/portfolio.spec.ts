import { expect, test } from '@playwright/test';

test.describe('Portfolio Smoke E2E', () => {
  test('renders Hero headshot, flagship project, zero page errors, and no obsolete strings', async ({
    page,
  }) => {
    const pageErrors: Error[] = [];
    page.on('pageerror', (err) => pageErrors.push(err));

    await page.goto('/', { waitUntil: 'networkidle' });

    await expect(page).toHaveTitle(/Gabriel Murillo/i);

    const h1 = page.locator('h1').first();
    await expect(h1).toContainText('AI & Data');
    await expect(h1).toContainText('Engineer');

    const headshot = page.locator('img[alt*="Gabriel Santiago Murillo"]').first();
    await expect(headshot).toBeVisible();
    const naturalWidth = await headshot.evaluate(
      (img: HTMLImageElement) => img.naturalWidth
    );
    expect(naturalWidth).toBeGreaterThan(0);

    await expect(
      page
        .getByRole('heading', {
          name: 'Clinical Trial Eligibility & Evidence Triage Agent',
        })
        .first()
    ).toBeVisible();

    const liveDemoLinks = page.locator(
      'a[href="https://clinical-trial-evidence-agent.vercel.app"]'
    );
    await expect(liveDemoLinks.first()).toBeVisible();
    expect(await liveDemoLinks.count()).toBeGreaterThanOrEqual(2);

    const bodyText = await page.locator('body').innerText();
    expect(bodyText).not.toContain('+57 314');
    expect(bodyText).not.toContain('/docs/cv-gabriel-murillo.pdf');
    expect(bodyText).not.toContain('Healthcare Analytics Corp');
    expect(bodyText).not.toContain('MedTech Solutions');

    expect(pageErrors).toHaveLength(0);
  });

  test('serves verified 2026 API payloads, assets, and Zod validation', async ({
    request,
  }) => {
    const healthRes = await request.get('/api/health');
    expect(healthRes.status()).toBe(200);
    const healthJson = await healthRes.json();
    expect(healthJson.status).toBe('healthy');

    const projectsRes = await request.get('/api/projects');
    expect(projectsRes.status()).toBe(200);
    const projectsJson = await projectsRes.json();
    expect(projectsJson.projects).toHaveLength(6);
    expect(projectsJson.projects[0].id).toBe('clinical-trial-evidence-agent');
    expect(projectsJson.projects[0].image).toBe('/img/clinical-agent.webp');
    expect(projectsJson.projects[0].demoUrl).toBe(
      'https://clinical-trial-evidence-agent.vercel.app'
    );

    const agentImgRes = await request.get('/img/clinical-agent.webp');
    expect(agentImgRes.status()).toBe(200);
    const lakehouseImgRes = await request.get('/img/fhir-lakehouse.webp');
    expect(lakehouseImgRes.status()).toBe(200);
    const headshotRes = await request.get('/img/profile_photo_new.webp');
    expect(headshotRes.status()).toBe(200);

    const skillsRes = await request.get('/api/skills');
    expect(skillsRes.status()).toBe(200);
    const skillsJson = await skillsRes.json();
    expect(skillsJson.categories).toHaveLength(4);

    const badContactRes = await request.post('/api/contact', {
      data: { name: 'A', email: 'bad', message: 'short' },
    });
    expect(badContactRes.status()).toBe(400);
  });

  test('links the FHIR lakehouse repo from the Data Engineering filter', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });

    const projectsSection = page.locator('#projects');
    await projectsSection
      .getByRole('button', { name: 'Data Engineering', exact: true })
      .click();

    await expect(
      projectsSection.getByRole('heading', { name: 'Clinical FHIR Lakehouse & Hybrid Search' })
    ).toBeVisible();
    const repoLink = projectsSection.getByRole('link', { name: 'View on GitHub' });
    await expect(repoLink).toHaveCount(1);
    await expect(repoLink).toHaveAttribute(
      'href',
      'https://github.com/GabrielSMurillo/clinical-fhir-lakehouse'
    );
    await expect(projectsSection.getByRole('link', { name: 'Live Site' })).toHaveCount(0);
  });

  test('filters project cards interactively by category', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });

    const projectsSection = page.locator('#projects');
    await projectsSection.scrollIntoViewIfNeeded();

    const malariaHeading = projectsSection.getByRole('heading', {
      name: /Two-Patch Ross-Macdonald/i,
    });
    await expect(malariaHeading).toBeVisible();

    await projectsSection
      .getByRole('button', { name: 'Agentic AI', exact: true })
      .click();

    await expect(
      projectsSection
        .getByRole('heading', {
          name: 'Clinical Trial Eligibility & Evidence Triage Agent',
        })
        .first()
    ).toBeVisible();
    await expect(malariaHeading).toBeHidden();

    await projectsSection
      .getByRole('button', { name: 'All', exact: true })
      .click();
    await expect(malariaHeading).toBeVisible();
  });

  test('opens the flagship case study from the home page', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.getByRole('link', { name: 'Read the Case Study' }).click();
    await expect(page).toHaveURL(/\/projects\/clinical-trial-evidence-agent$/);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('clinical trial agent');
    await expect(page.getByRole('heading', { name: 'Known limits' })).toBeVisible();
  });

  for (const width of [375, 1024]) {
    test(`has no horizontal scroll at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      for (const path of ['/', '/projects/clinical-trial-evidence-agent']) {
        await page.goto(path, { waitUntil: 'networkidle' });
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth
        );
        expect(overflow, path).toBeLessThanOrEqual(0);
      }
    });
  }
});
