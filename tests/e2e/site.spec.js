const fs = require('node:fs');
const path = require('node:path');
const { test, expect } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;
const ROOT = path.resolve(__dirname, '../..');
const POSTS = ['the-real-cost-of-a-first-month-abroad', 'choosing-a-neighbourhood-before-you-visit', 'what-a-relocation-adviser-actually-does'];

async function imagesLoaded(page) {
  await page.evaluate(() => { document.querySelectorAll('img').forEach((img) => { img.loading = 'eager'; }); });
  await expect.poll(() => page.$$eval('img', (imgs) => imgs.every((i) => i.complete && i.naturalWidth > 0)), { timeout: 7000 }).toBe(true);
}

test('home renders hero, coverage strip, city cards, method, services, and insights', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('h1')).toContainText('Move well');
  await expect(page.locator('.city-card')).toHaveCount(4);
  await expect(page.locator('.method-grid li')).toHaveCount(4);
  await expect(page.locator('.service-mini li')).toHaveCount(4);
  await expect(page.locator('.insight-card')).toHaveCount(3);
  await imagesLoaded(page);
  expect(errors).toEqual([]);
});

test('city comparison updates both columns and rent verdict', async ({ page }) => {
  await page.goto('/pages/destinations.html');
  await expect(page.locator('#compare-head-a')).toHaveText('Lisbon');
  await expect(page.locator('#compare-head-b')).toHaveText('Copenhagen');
  await expect(page.locator('[data-city-a="rent"]')).toHaveText('1,350 EUR');
  await expect(page.locator('#compare-verdict')).toContainText('cheaper');
  await page.locator('#city-a').selectOption('copenhagen');
  await page.locator('#city-b').selectOption('porto');
  await expect(page.locator('#compare-head-a')).toHaveText('Copenhagen');
  await expect(page.locator('#compare-head-b')).toHaveText('Porto');
  await expect(page.locator('[data-city-a="rent"]')).toHaveText('2,100 EUR');
  await expect(page.locator('[data-city-b="visa"]')).toHaveText('D7 passive income and work visa');
  await expect(page.locator('#compare-verdict')).toHaveText('Porto is about 55% cheaper on rent than Copenhagen.');
  await expect(page.locator('#compare-note-b')).toContainText('Porto note');
});

test('plan builder updates summary with household, budget, window, and priorities', async ({ page }) => {
  await page.goto('/pages/plan.html');
  await expect(page.locator('#plan-summary-city')).toHaveText('Lisbon');
  await expect(page.locator('#plan-summary-streams')).toHaveText('0 open workstreams');
  await page.locator('#plan-city').selectOption('rotterdam');
  await page.locator('input[name="household"][value="Family with children"]').check();
  await page.locator('#plan-budget').fill('2200');
  await page.locator('#plan-window').selectOption('6 to 12 months');
  await page.locator('input[name="priority"][value="Visa and permits"]').check();
  await page.locator('input[name="priority"][value="Schools and childcare"]').check();
  await expect(page.locator('#plan-summary-city')).toHaveText('Rotterdam');
  await expect(page.locator('#plan-summary-tagline')).toContainText('24-week roadmap for a family with children');
  await expect(page.locator('#plan-summary-budget')).toHaveText('2,200 EUR / month');
  await expect(page.locator('#plan-budget-output')).toHaveText('2,200 EUR');
  await expect(page.locator('#plan-summary-priorities')).toContainText('Visa and permits, Schools and childcare');
  await expect(page.locator('#plan-summary-streams')).toHaveText('2 open workstreams');
});

test('plan builder validates contact and priorities then persists confirmation', async ({ page }) => {
  await page.goto('/pages/plan.html');
  await page.locator('.plan-summary button[type="submit"]').click();
  await expect(page.locator('#plan-result')).toBeHidden();
  await expect(page.locator('#plan-status')).toContainText('name and a valid email');
  await page.locator('#plan-name').fill('Tomas Reed');
  await page.locator('#plan-email').fill('tomas@example.com');
  await page.locator('.plan-summary button[type="submit"]').click();
  await expect(page.locator('#plan-result')).toBeHidden();
  await expect(page.locator('#plan-status')).toContainText('at least one priority');
  await page.locator('input[name="priority"][value="Housing search"]').check();
  await page.locator('#plan-city').selectOption('porto');
  await page.locator('.plan-summary button[type="submit"]').click();
  await expect(page.locator('#plan-result')).toBeVisible();
  await expect(page.locator('#plan-result')).toContainText('Tomas Reed');
  await expect(page.locator('#plan-result')).toContainText('Porto');
  await expect(page.locator('#plan-result')).toContainText('NB-2026-');
  await page.reload();
  await expect(page.locator('#plan-result')).toBeVisible();
  await expect(page.locator('#plan-result')).toContainText('Tomas Reed');
});

test('destination card link preselects the city in the plan builder', async ({ page }) => {
  await page.goto('/pages/plan.html?city=copenhagen');
  await expect(page.locator('#plan-city')).toHaveValue('copenhagen');
  await expect(page.locator('#plan-summary-city')).toHaveText('Copenhagen');
  await page.goto('/');
  await expect(page.locator('.city-link').nth(2)).toHaveAttribute('href', 'pages/plan.html?city=copenhagen');
  await page.goto('/pages/destinations.html');
  await expect(page.locator('.dest-row').nth(2).locator('a.btn')).toHaveAttribute('href', 'pages/plan.html?city=copenhagen');
});

test('services page lists four services with fees and engagement steps', async ({ page }) => {
  await page.goto('/pages/services.html');
  await expect(page.locator('.service-row')).toHaveCount(4);
  await expect(page.locator('.service-row').first().locator('.service-row__fee')).toContainText('950');
  await expect(page.locator('.nb-method--light .method-grid li')).toHaveCount(4);
  await expect(page.locator('.who-list li')).toHaveCount(4);
});

test('insights index lists three notes and article renders prose and related card', async ({ page }) => {
  await page.goto('/pages/insights.html');
  await expect(page.locator('.insight-row')).toHaveCount(3);
  await page.goto('/pages/insights/choosing-a-neighbourhood-before-you-visit.html');
  await expect(page.locator('h1')).toHaveText('Choosing a neighbourhood before you visit');
  await expect(page.locator('.article-prose p')).toHaveCount(2);
  await expect(page.locator('.article-prose blockquote')).toBeVisible();
  await expect(page.locator('.article-aside a.btn')).toHaveAttribute('href', 'pages/destinations.html');
  await imagesLoaded(page);
});

test('destination profiles list four cities with notes and stats', async ({ page }) => {
  await page.goto('/pages/destinations.html');
  await expect(page.locator('.compare-table tbody tr')).toHaveCount(8);
  await expect(page.locator('.dest-row')).toHaveCount(4);
  await expect(page.locator('.dest-row').nth(1)).toContainText('Rotterdam');
  await expect(page.locator('.dest-row').nth(1)).toContainText('1,650 EUR');
  await imagesLoaded(page);
});

test('all routes render and internal links resolve', async ({ page }) => {
  const routes = ['index.html', 'pages/destinations.html', 'pages/services.html', 'pages/insights.html', 'pages/plan.html', ...POSTS.map((slug) => `pages/insights/${slug}.html`)];
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  for (const route of routes) {
    await page.goto('/' + (route === 'index.html' ? '' : route));
    await expect(page.locator('h1')).toHaveCount(1);
    expect(await page.title()).not.toBe('');
    await expect(page.locator('.site-footer a[href="https://github.com/gtkrshnaaa"]')).toBeVisible();
    const links = await page.$$eval('a[href]', (nodes) => nodes.map((n) => ({ raw: n.getAttribute('href'), absolute: n.href })));
    for (const link of links) {
      if (!link.raw || link.raw.startsWith('#') || link.raw.startsWith('mailto:')) continue;
      const resolved = new URL(link.absolute);
      if (resolved.origin !== new URL(page.url()).origin) continue;
      const local = path.join(ROOT, decodeURIComponent(resolved.pathname));
      expect(fs.existsSync(local), `broken link ${link.raw} on ${route}`).toBe(true);
    }
  }
  expect(errors).toEqual([]);
});

test('responsive layouts avoid overflow and axe checks pass', async ({ page }) => {
  test.setTimeout(70000);
  for (const viewport of [{ width: 390, height: 844 }, { width: 768, height: 1024 }, { width: 1280, height: 900 }]) {
    await page.setViewportSize(viewport);
    for (const route of ['/', '/pages/destinations.html', '/pages/services.html', '/pages/plan.html']) {
      await page.goto(route);
      await imagesLoaded(page);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow, `overflow on ${route} at ${viewport.width}px`).toBeLessThanOrEqual(1);
    }
  }
  const routes = ['/', '/pages/destinations.html', '/pages/services.html', '/pages/plan.html', '/pages/insights.html', '/pages/insights/the-real-cost-of-a-first-month-abroad.html'];
  for (const route of routes) {
    await page.goto(route);
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice']).analyze();
    expect(results.violations, `axe violations on ${route}: ${JSON.stringify(results.violations.map((v) => v.id))}`).toEqual([]);
  }
  await page.goto('/pages/plan.html');
  await page.locator('#plan-name').fill('Tomas Reed');
  await page.locator('#plan-email').fill('tomas@example.com');
  await page.locator('input[name="priority"][value="Housing search"]').check();
  await page.locator('.plan-summary button[type="submit"]').click();
  const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice']).analyze();
  expect(results.violations, `axe plan confirmation: ${JSON.stringify(results.violations.map((v) => v.id))}`).toEqual([]);
});
