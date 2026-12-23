import type { AnchorHTMLAttributes, ReactElement, ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface GhostLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  children: ReactNode;
}

/** Secondary link: mono, uppercase, underlined on hover. */
export function GhostLink({ children, className, ...props }: GhostLinkProps): ReactElement {
  return (
    <a
      className={cn(
        'inline-flex min-h-11 items-center font-mono text-[length:var(--text-micro)] uppercase tracking-[var(--tracking-wide)] text-current no-underline',
        'underline-offset-4 hover:text-accent hover:underline active:scale-[0.98]',
        className,
      )}
      {...props}
    >
      {children}
    </a>
  );
}
