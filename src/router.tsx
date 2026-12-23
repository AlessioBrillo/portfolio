import { useEffect, type ReactElement } from 'react';
import { createBrowserRouter, Outlet, ScrollRestoration } from 'react-router-dom';
import { ErrorScreen } from '@/components/ErrorScreen';
import { HomePage } from '@/pages/HomePage';
import { LegalPage } from '@/pages/LegalPage';
import { PrivacyPage } from '@/pages/PrivacyPage';
import { CaseStudyPage } from '@/pages/CaseStudyPage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { LocaleContext, type Locale } from '@/lib/locale';

/**
 * Case studies are shareable, indexable routes (`/{domain}/{slug}`) rather than
 * overlays — see ADR-0005. The single page itself lives at the root.
 *
 * The layout route hosts the data router's `ScrollRestoration`: new
 * navigations land at the top of the page, and the back button returns to the
 * exact scroll position on the single page (ADR-0005's premise, covered by
 * `e2e/case-study.e2e.ts`) — deterministic behaviour instead of whatever the
 * browser happens to do with `history.scrollRestoration`.
 *
 * In-page anchors must be router `Link`s. A native `<a href="#id">` reaches the
 * router as a back/forward step, and `ScrollRestoration` then puts the page
 * back where it was instead of at the section (ADR-0030).
 */
function RootLayout(): ReactElement {
  return (
    <>
      <ScrollRestoration />
      <Outlet />
    </>
  );
}

/** Provides the locale of a route branch and keeps `<html lang>` in step (ADR-0031). */
function LocaleLayout({ locale }: { locale: Locale }): ReactElement {
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);
  return (
    <LocaleContext value={locale}>
      <Outlet />
    </LocaleContext>
  );
}

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    // Without it the router shows its own developer screen when a page throws.
    errorElement: <ErrorScreen />,
    children: [
      {
        element: <LocaleLayout locale="it" />,
        children: [
          { path: '/', element: <HomePage /> },
          // One bilingual document each, ahead of the dynamic study route.
          { path: '/privacy', element: <PrivacyPage /> },
          { path: '/legal', element: <LegalPage /> },
          { path: '/:domain/:slug', element: <CaseStudyPage /> },
          { path: '*', element: <NotFoundPage /> },
        ],
      },
      {
        path: '/en',
        element: <LocaleLayout locale="en" />,
        children: [
          { index: true, element: <HomePage /> },
          { path: ':domain/:slug', element: <CaseStudyPage /> },
          { path: '*', element: <NotFoundPage /> },
        ],
      },
    ],
  },
]);
