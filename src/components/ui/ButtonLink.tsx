import type { AnchorHTMLAttributes, ReactElement, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { BUTTON_BASE } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  children: ReactNode;
  /** Router destination; when omitted the native `href` is used. */
  to?: string;
}

/**
 * The link-shaped actuator for final CTAs: mailto, PDF downloads and router
 * destinations. Uses the same visual contract as `Button` but stays a real
 * anchor, so "open in new tab" and assistive technology both work.
 */
export function ButtonLink({
  children,
  className,
  to,
  href,
  ...props
}: ButtonLinkProps): ReactElement {
  const classes = cn(BUTTON_BASE, 'no-underline', className);
  return to ? (
    <Link to={to} className={classes} {...props}>
      {children}
    </Link>
  ) : (
    <a href={href} className={classes} {...props}>
      {children}
    </a>
  );
}
