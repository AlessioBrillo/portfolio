import type { ButtonHTMLAttributes, ReactElement, ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
}

/**
 * The one primary action of a section: solid red, square, pure white label. White on
 * the accent clears AA and ink does not (`tokens.test.ts`, ADR-0036).
 *
 * Shared with `ButtonLink` so a navigation CTA is a real link (keyboard,
 * middle-click, "open in new tab") while keeping one visual vocabulary.
 */
export const BUTTON_BASE = cn(
  'inline-flex items-center justify-center rounded-none bg-accent px-8 py-4',
  'text-base font-semibold text-paper-elevated',
  'transition-transform duration-[var(--duration-fast)] ease-[var(--ease-sharp)]',
  'hover:-translate-y-0.5 active:translate-y-0',
);

export function Button({
  children,
  className,
  type = 'button',
  ...props
}: ButtonProps): ReactElement {
  return (
    <button type={type} className={cn(BUTTON_BASE, className)} {...props}>
      {children}
    </button>
  );
}
