import { expect, test, type Page } from '@playwright/test';

/**
 * Layout-integrity gate (ADR-0029).
 *
 * An earlier revision wrapped every band's children in `.grid-blueprint`, a
 * 12-column CSS grid. Because the children were auto-placed into a single
 * column, sections collapsed to ~20px and overlapped at every breakpoint.
 * The tonal harness never measured geometry, so the collapse shipped.
 *
 * These assertions measure real layout in a browser: no horizontal overflow,
 * section content spanning the available width, no clipped headings, and no
 * collision between the fixed altitude gauge and the content column.
 */

const SECTION_IDS = [
  'hero',
  'who',
  'mosaic',
  'ai-physics',
  'work-school',
  'sky-sport',
  'experiences',
  'contact',
] as const;

async function openHome(page: Page): Promise<void> {
  await page.goto('/');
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

test('the altitude gauge never covers the content column', async ({ page }) => {
  await openHome(page);
  const collision = await page.evaluate(() => {
    const gauge = document.querySelector('nav[aria-label="Altitude navigation"]');
    if (!gauge || getComputedStyle(gauge).display === 'none') return false;
    const gaugeBox = gauge.getBoundingClientRect();
    // Measure the real content edge, not the padded wrapper: the xl+ gutter is
    // deliberately reserved by padding on the wrapper.
    const contentBoxes = Array.from(
      document.querySelectorAll('section > div:not(.blueprint-lines)'),
    ).map((wrapper) => {
      const children = Array.from(wrapper.children).map((child) => child.getBoundingClientRect());
      return {
        right: children.length > 0 ? Math.max(...children.map((box) => box.right)) : 0,
        top: wrapper.getBoundingClientRect().top,
        bottom: wrapper.getBoundingClientRect().bottom,
      };
    });
    return contentBoxes.some(
      (box) =>
        box.right > gaugeBox.left + 1 && box.top < gaugeBox.bottom && box.bottom > gaugeBox.top,
    );
  });
  expect(collision).toBe(false);
});

test('case-study routes do not overflow horizontally', async ({ page }) => {
  await page.goto('/ai/physics-of-flight');
  await page.waitForLoadState('networkidle');
  const measured = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    viewport: window.innerWidth,
  }));
  expect(measured.scrollWidth).toBeLessThanOrEqual(measured.viewport + 1);
});
