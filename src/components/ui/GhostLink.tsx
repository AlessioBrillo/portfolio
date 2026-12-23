import type { AnchorHTMLAttributes, ReactElement, ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface GhostLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  children: ReactNode;
}

/** Secondary link: underlined in red on hover. */
export function GhostLink({ children, className, ...props }: GhostLinkProps): ReactElement {
  return (
    <a
      className={cn(
        'inline-flex min-h-11 items-center text-base font-medium text-current no-underline',
        'underline-offset-4 decoration-accent decoration-2 hover:underline',
        className,
      )}
      {...props}
    >
      {children}
    </a>
  );
}
