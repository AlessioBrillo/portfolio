import { expect, test } from '@playwright/test';
import { getPublishedCaseStudies } from '../src/content/case-studies/registry';
import { hasCanonicalOrigin } from './env';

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
      await expect(page.getByRole('link', { name: /All projects/ }).first()).toBeVisible();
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

    await expect(page.getByRole('heading', { name: 'Page not found.' })).toBeVisible();
    await expect(page).toHaveTitle(/Page not found/);
  });

  test('link previews read the right language and title without running scripts', async ({
    request,
  }, testInfo) => {
    test.skip(!testInfo.config.webServer?.command.includes('preview'), 'written by the build');
    const head = async (path: string): Promise<string> => (await request.get(path)).text();
    expect(await head('/')).toContain('<html lang="it">');
    // `vite preview` needs the slash; `npm run smoke` checks `/en` on Vercel.
    expect(await head('/en/')).toContain('<html lang="en">');
    expect(await head('/en/')).toContain('content="Student. I build things');
    expect(await head('/en/work/the-ascent/')).toContain('<title>The Ascent, engineered in the open');
    expect(await head('/work/the-ascent/')).toContain('<title>The Ascent, progettato in pubblico');
  });

  test('the page talks to no other origin', async ({ page, baseURL }) => {
    const foreign: string[] = [];
    page.on('request', (request) => {
      const url = new URL(request.url());
      if (url.protocol.startsWith('http') && url.origin !== baseURL) foreign.push(request.url());
    });
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    expect(foreign).toEqual([]);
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
      await page.getByRole('link', { name: /Next project/ }).click();
      await expect(page).toHaveURL(new RegExp(`/${study.domain}/${escapeRegExp(study.slug)}$`));
    }

    for (const study of [...PUBLISHED].reverse().slice(1)) {
      await page.getByRole('link', { name: /Previous project/ }).click();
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
