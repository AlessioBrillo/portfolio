import { render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { ErrorScreen } from '@/components/ErrorScreen';

function Bomb(): never {
  throw new Error('secret detail');
}

describe('ErrorBoundary with ErrorScreen', () => {
  beforeEach(() => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
    window.history.pushState(null, '', '/');
  });

  it('renders its children while nothing fails', () => {
    render(<ErrorBoundary fallback="broken">fine</ErrorBoundary>);
    expect(screen.getByText('fine')).toBeInTheDocument();
  });

  // No router around it on purpose: that is where the root boundary lives.
  it.each([
    ['/', 'Qualcosa si è rotto.', '/'],
    ['/en/work/the-ascent', 'Something broke.', '/en'],
  ])('at %s explains the failure and offers a way out', (path, title, home) => {
    window.history.pushState(null, '', path);
    render(
      <ErrorBoundary fallback={<ErrorScreen />}>
        <Bomb />
      </ErrorBoundary>,
    );
    expect(screen.getByRole('alert')).toHaveTextContent(title);
    expect(screen.getByRole('link')).toHaveAttribute('href', home);
    expect(document.body).not.toHaveTextContent('secret detail');
  });
});
