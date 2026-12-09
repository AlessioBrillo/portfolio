import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import { ButtonLink } from '@/components/ui/ButtonLink';

describe('ButtonLink', () => {
  it('renders as a router Link when "to" is provided', () => {
    render(
      <MemoryRouter>
        <ButtonLink to="/test">Test Link</ButtonLink>
      </MemoryRouter>,
    );
    const link = screen.getByRole('link', { name: 'Test Link' });
    expect(link).toHaveAttribute('href', '/test');
  });

  it('renders as an anchor tag when "to" is omitted', () => {
    render(<ButtonLink href="https://example.com">External Link</ButtonLink>);
    const link = screen.getByRole('link', { name: 'External Link' });
    expect(link).toHaveAttribute('href', 'https://example.com');
  });
});
