import { expect, test, type Page } from '@playwright/test';

/**
 * Layout-integrity gate (ADR-0032).
 *
 * An earlier revision wrapped every band's children in `.grid-blueprint`, a
 * 12-column CSS grid. Because the children were auto-placed into a single
 * column, sections collapsed to ~20px and overlapped at every breakpoint.
 * The tonal harness never measured geometry, so the collapse shipped.
 *
 * These assertions measure real layout in a browser: no horizontal overflow,
 * section content spanning the available width and no clipped headings.
 */

const SECTION_IDS = ['hero', 'about', 'projects', 'beyond', 'contact'] as const;

async function openHome(page: Page, path = '/'): Promise<void> {
  await page.goto(path);
  // The sections arrive with the lazy scene, which can outlast `networkidle`.
  await page.locator('#hero').waitFor();
  await page.evaluate(() => document.fonts?.ready ?? Promise.resolve());
  await page.waitForLoadState('networkidle');
}

test('the page never overflows horizontally', async ({ page }) => {
  await openHome(page);
  const measured = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    viewport: window.innerWidth,
  }));
  expect(measured.scrollWidth).toBeLessThanOrEqual(measured.viewport + 1);
});

test('every section fills its content column', async ({ page }) => {
  await openHome(page);
  for (const id of SECTION_IDS) {
    const box = await page.evaluate((sectionId) => {
      const section = document.getElementById(sectionId);
      const wrapper = section?.querySelector<HTMLElement>(':scope > div:not(.blueprint-lines)');
      if (!section || !wrapper) return null;
      const children = Array.from(wrapper.children).map((child) => child.getBoundingClientRect().width);
      return {
        sectionWidth: section.getBoundingClientRect().width,
        wrapperWidth: wrapper.getBoundingClientRect().width,
        widestChild: children.length > 0 ? Math.max(...children) : 0,
      };
    }, id);

    expect(box, `section #${id} must render its content wrapper`).not.toBeNull();
    expect(box!.wrapperWidth).toBeGreaterThanOrEqual(box!.sectionWidth * 0.6);
    expect(box!.widestChild).toBeGreaterThanOrEqual(box!.wrapperWidth * 0.85);
  }
});

test('headings are not clipped', async ({ page }) => {
  await openHome(page);
  const clipped = await page.evaluate(() =>
    Array.from(document.querySelectorAll('h1, h2, h3'))
      .filter((heading) => heading.scrollWidth > heading.clientWidth + 1)
      .map((heading) => heading.textContent?.trim() ?? '(empty)'),
  );
  expect(clipped).toEqual([]);
});

test('case-study routes do not overflow horizontally', async ({ page }) => {
  await page.goto('/work/the-ascent');
  await page.waitForLoadState('networkidle');
  const measured = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    viewport: window.innerWidth,
  }));
  expect(measured.scrollWidth).toBeLessThanOrEqual(measured.viewport + 1);
});

test('the top bar always says where the reader is', async ({ page }) => {
  await openHome(page, '/en');
  const wide = (page.viewportSize()?.width ?? 0) >= 1024;
  for (const [id, name] of [
    ['projects', 'Projects'],
    ['beyond', 'Beyond'],
    ['contact', 'Contact'],
  ] as const) {
    await page.locator(`footer a[href$="#${id}"]`).click();
    await expect(page.locator(`#${id} h2`)).toBeInViewport();
    const header = page.locator('header').first();
    await expect(header).toBeInViewport();
    if (wide) {
      await expect(header.locator('[aria-current="true"]')).toContainText(name);
    } else {
      await expect(header.getByRole('button')).toContainText(name);
    }
  }
});

test('the language link keeps the section and changes the document language', async ({ page }) => {
  await openHome(page, '/en#projects');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  const link = page.getByRole('link', { name: 'Leggi in italiano' });
  await expect(link).toHaveAttribute('href', '/#projects');
  await link.click();
  await expect(page).toHaveURL(/\/#projects$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'it');
  await expect(page.getByRole('heading', { name: 'Cosa sto costruendo' })).toBeInViewport();
});

test('the small-screen menu jumps to a section', async ({ page }) => {
  test.skip((page.viewportSize()?.width ?? 0) >= 1024, 'the menu only exists on narrow screens');
  await openHome(page, '/en');
  // From Contact: its content must not paint over the open menu.
  await page.locator('footer a[href$="#contact"]').click();
  await page.getByRole('button', { name: /Open menu/ }).click();
  await page.getByRole('dialog').getByRole('link', { name: /Beyond/ }).click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(page.getByRole('heading', { name: 'Off the keyboard' })).toBeInViewport();
});

test('a project page opened directly leads back to a section', async ({ page }) => {
  await page.goto('/en/work/the-ascent');
  const wide = (page.viewportSize()?.width ?? 0) >= 1024;
  if (wide) {
    await page.getByRole('banner').getByRole('link', { name: /Projects/ }).click();
  } else {
    await page.getByRole('button', { name: /Open menu/ }).click();
    await page.getByRole('dialog').getByRole('link', { name: /Projects/ }).click();
  }
  await expect(page).toHaveURL(/\/en#projects$/);
  await expect(page.locator('#projects h2')).toBeInViewport();
});

test('the language link on a project page stays on that page', async ({ page }) => {
  await page.goto('/en/work/the-ascent');
  await page.getByRole('link', { name: 'Leggi in italiano' }).click();
  await expect(page).toHaveURL(/\/work\/the-ascent$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'it');
});

test('back from a project page returns to where the reader was, not to the hash', async ({
  page,
}) => {
  await openHome(page, '/en#projects');
  const card = page.getByRole('link', { name: /^The Ascent In progress/ });
  await card.scrollIntoViewIfNeeded();
  await page.mouse.wheel(0, 120);
  await page.waitForTimeout(300);
  const before = await page.evaluate(() => window.scrollY);
  await card.click();
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await page.goBack();
  await expect
    .poll(async () => Math.abs((await page.evaluate(() => window.scrollY)) - before))
    .toBeLessThan(20);
});
