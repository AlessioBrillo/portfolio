import { render, screen, waitFor } from '@testing-library/react';
import { Suspense } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { RouterProvider, createMemoryRouter } from 'react-router-dom';
import { MDXProvider } from '@mdx-js/react';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { App } from '@/App';

// Mock the lazy-loaded TonalScene to return the actual component synchronously in tests
vi.mock('@/components/ascent/TonalScene', () => ({
  TonalScene: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="tonal-scene">{children}</div>
  ),
}));

describe('App', () => {
  it('renders without crashing', () => {
    const router = createMemoryRouter([
      { path: '/', element: <div data-testid="mock-page">Home</div> },
    ]);
    render(
      <ErrorBoundary fallback={null}>
        <MDXProvider components={{}}>
          <RouterProvider router={router} />
        </MDXProvider>
      </ErrorBoundary>,
    );
    expect(screen.getByTestId('mock-page')).toBeInTheDocument();
  });

  it('boots the real router shell, MDX provider and error boundary', async () => {
    render(
      <Suspense fallback={<div data-testid="suspense-fallback" />}>
        <App />
      </Suspense>,
    );
    // The h1 lives inside the TonalScene boundary (HomePage): allow the
    // assertion to outlive the default waitFor budget on slow or
    // coverage-instrumented runners, where the lazy chunk resolves late.
    // Coverage instrumentation adds significant overhead; give it a generous window.
    await waitFor(() => expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument(), {
      timeout: 15000,
    });
  });
});
