import { render, screen, fireEvent } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Contact } from '@/sections/Contact';
import { SITE } from '@/lib/site';

describe('Contact', () => {
  it('renders the closing invitation', () => {
    render(<Contact />);
    expect(screen.getByRole('region', { name: /contact/i })).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Landing Protocol: Establish Communications' }),
    ).toBeInTheDocument();
  });

  it('links the primary CTA to the public email address', () => {
    render(<Contact />);
    const emailLink = screen.getByRole('link', { name: 'Email Me' });
    expect(emailLink).toHaveAttribute('href', `mailto:${SITE.email}`);
  });

  it('links the ghost link to the LinkedIn profile in a new tab', () => {
    render(<Contact />);
    const linkedin = screen.getByRole('link', { name: 'LinkedIn' });
    expect(linkedin).toHaveAttribute('href', SITE.linkedinUrl);
    expect(linkedin).toHaveAttribute('target', '_blank');
  });

  it('copies email to clipboard on click', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    });
    render(<Contact />);
    const copyButton = screen.getByRole('button', { name: /copy email/i });
    fireEvent.click(copyButton);
    expect(writeText).toHaveBeenCalledWith(SITE.email);
    expect(
      await screen.findByText(new RegExp(`${SITE.email} copied to clipboard`, 'i')),
    ).toBeInTheDocument();
  });

  it('handles clipboard copy failure', async () => {
    const writeText = vi.fn().mockRejectedValue(new Error('Clipboard denied'));
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    });
    render(<Contact />);
    const copyButton = screen.getByRole('button', { name: /copy email/i });
    fireEvent.click(copyButton);
    expect(writeText).toHaveBeenCalled();
    // Verify it doesn't show copied message
    expect(screen.queryByText(/copied to clipboard/i)).not.toBeInTheDocument();
  });
});
