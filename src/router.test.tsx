import { render, screen, waitFor } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { router } from '@/router';

vi.mock('@/components/ascent/TonalScene', () => ({
  TonalScene: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));

describe('router', () => {
  it.each([
    ['/', 'it', 'ALESSIO BRILLO'],
    ['/en', 'en', 'ALESSIO BRILLO'],
    ['/work/the-ascent', 'it', 'The Ascent, progettato in pubblico'],
    ['/en/work/the-ascent', 'en', 'The Ascent, engineered in the open'],
    ['/privacy', 'it', 'Privacy'],
    ['/legal', 'it', 'Legal'],
    ['/nope', 'it', 'Pagina non trovata.'],
    ['/en/nope', 'en', 'Page not found.'],
  ])('%s renders in %s', async (path, lang, heading) => {
    const memoryRouter = createMemoryRouter(router.routes, { initialEntries: [path] });
    render(<RouterProvider router={memoryRouter} />);
    await waitFor(
      () => expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(heading),
      { timeout: 10_000 },
    );
    expect(document.documentElement.lang).toBe(lang);
  });
});
