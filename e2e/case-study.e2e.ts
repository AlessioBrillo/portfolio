import { expect, test } from '@playwright/test';
import { getPublishedCaseStudies } from '../src/content/case-studies/registry';
import { hasAnalytics, hasCanonicalOrigin } from './env';

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const PUBLISHED = getPublishedCaseStudies();

/**
 * Exercises the case-study surface that unit tests cannot reach in a browser
 * (ADR-0005): deep links resolve to the study with its route head, unknown
 * slugs fall to the 404 in voice, and — the pipeline's promise — the back
 * button returns to the exact scroll position on the single page. The deep
 * link and prev/next tests are driven by the registry, so a study added to
 * `PUBLISHED_ORDER` is covered without editing this file.
 */
test.describe('case study routes', () => {
  for (const study of PUBLISHED) {
    test(`deep link renders ${study.domain}/${study.slug} with its meta head`, async ({ page }) => {
      await page.goto(`/en/${study.domain}/${study.slug}`);

      await expect(page.getByRole('heading', { level: 1 })).toContainText(study.title);
      await expect(page).toHaveTitle(new RegExp(escapeRegExp(study.title)));
      await expect(page.getByRole('link', { name: /Back to the ascent/ })).toBeVisible();
      // The MDX content loads lazily via Suspense; wait for the first h2 to appear
      await expect(page.getByRole('heading', { level: 2 }).first()).toBeVisible({ timeout: 15000 });
      await expect(page.locator('meta[name="robots"][content="noindex"]')).toHaveCount(0);
      // Canonical policy (src/lib/site.ts): the link appears exactly when the
      // deployment set VITE_SITE_URL — never an empty link on a preview, and
      // the real origin once configured. The assertion flips with the env so
      // the production build stays testable, not frozen in the pre-domain state.
      await expect(page.locator('link[rel="canonical"]')).toHaveCount(hasCanonicalOrigin ? 1 : 0);
    });
  }

  test('unknown slug lands on the 404 in voice', async ({ page }) => {
    await page.goto('/en/ai/does-not-exist');

    await expect(page.getByRole('heading', { name: 'Lost altitude.' })).toBeVisible();
    await expect(page).toHaveTitle(/Lost altitude/);
  });

  test('analytics beacon matches the deploy-time env pair (ADR-0013/0020)', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('script[data-domain]')).toHaveCount(hasAnalytics ? 1 : 0);
  });

  test('preview deploy without env vars makes no requests to plausible.io (ADR-0020)', async ({ page }) => {
    test.skip(hasAnalytics, 'Only meaningful on pre-domain deployments (no Plausible env vars).');

    const plausibleRequests: string[] = [];
    page.on('request', (request) => {
      const url = request.url();
      if (url.includes('plausible.io')) {
        plausibleRequests.push(url);
      }
    });

    await page.goto('/');
    await page.waitForLoadState('networkidle');

    // Verify GET /js/script.js falls through to SPA fallback (dev HTML in dev, index.html in prod)
    // Not to plausible.io. In dev mode, Vite serves the dev HTML for unmatched routes.
    const scriptResponse = await page.request.get('/js/script.js');
    expect(scriptResponse.status()).toBe(200);
    const scriptContent = await scriptResponse.text();
    expect(scriptContent.toLowerCase()).toContain('<!doctype html>');

    // POST /api/event: in dev mode Vite returns 404 (no route), in production Vercel middleware handles it.
    // Either way, it must NOT reach plausible.io. Accept 200 (prod) or 404 (dev).
    const eventResponse = await page.request.post('/api/event', { data: {} });
    expect([200, 404]).toContain(eventResponse.status());
    if (eventResponse.status() === 200) {
      const eventContent = await eventResponse.text();
      expect(eventContent.toLowerCase()).toContain('<!doctype html>');
    }

    expect(plausibleRequests, 'No requests to plausible.io should be made on preview').toHaveLength(0);
  });

  test('prev/next navigation walks the curated order end to end', async ({ page }, testInfo) => {
    test.skip(
      testInfo.project.name !== 'desktop-1440',
      'Viewport-independent DOM assertion; a single project suffices.',
    );
    const first = PUBLISHED[0];
    const last = PUBLISHED[PUBLISHED.length - 1];
    expect(first).toBeDefined();
    expect(last).toBeDefined();

    await page.goto(`/en/${first?.domain}/${first?.slug}`);
    for (const study of PUBLISHED.slice(1)) {
      await page.getByRole('link', { name: /Next study/ }).click();
      await expect(page).toHaveURL(new RegExp(`/${study.domain}/${escapeRegExp(study.slug)}$`));
    }

    for (const study of [...PUBLISHED].reverse().slice(1)) {
      await page.getByRole('link', { name: /Previous study/ }).click();
      await expect(page).toHaveURL(new RegExp(`/${study.domain}/${escapeRegExp(study.slug)}$`));
    }
  });

  test('back navigation returns to the exact scroll position (ADR-0005)', async ({ page }) => {
    await page.goto('/en');

    // Anchor the depth to the tile itself, not a magic number: the sections above
    // the card grow with content (Phase 5), so a fixed offset would land on
    // different sections per breakpoint — and Playwright's actionability
    // scroll would silently change the position the back button must restore.
    const tile = page.getByRole('link', { name: /^The Ascent In progress/ });
    await tile.scrollIntoViewIfNeeded();
    await page.evaluate(() => window.scrollTo(0, Math.max(0, window.scrollY - 150)));
    await page.waitForTimeout(150);
    const before = await page.evaluate(() => window.scrollY);
    expect(before).toBeGreaterThan(200);

    await tile.click();
    await expect(page).toHaveURL(/\/en\/work\/the-ascent$/);

    await page.goBack();
    await expect(page).toHaveURL('/en');
    await page.waitForTimeout(250);

    const after = await page.evaluate(() => window.scrollY);
    expect(Math.abs(after - before)).toBeLessThan(Math.max(100, before * 0.15));
  });
});
