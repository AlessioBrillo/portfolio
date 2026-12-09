import { useEffect, useRef, useState, type ReactElement } from 'react';
import { useSceneTone } from '@/components/ascent/tone-context';
import { useCurrentSection } from '@/hooks/useCurrentSection';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { isNightSection } from '@/lib/section-tone';
import { cn } from '@/lib/utils';
import type { SectionId } from '@/types/domain';

/** Minimum scroll delta (px) between ticks before the bar hides/shows. */
const DIRECTION_THRESHOLD_PX = 8;

interface NavItem {
  readonly label: string;
  readonly href: string;
  readonly section?: SectionId;
}

/** The recruiter's three clicks: why, what, where else. Contact stays separate. */
const NAV_ITEMS: readonly NavItem[] = [
  { label: 'About', href: '#who', section: 'who' },
  { label: 'Studies', href: '#ai-physics', section: 'ai-physics' },
  { label: 'Work', href: '#work-school', section: 'work-school' },
  { label: 'Archive', href: '/archive' },
];

/**
 * Tone-aware top bar with section navigation and a keyboard-accessible mobile
 * menu. The bar follows the *live* scene tone (ADR-0011); solid-night sections
 * force night through `isNightSection`. It hides on scroll-down and reveals on
 * scroll-up (ADR-0006), and stays permanently visible under reduced motion
 * (ADR-0009). Movement is a compositor-friendly transform, no animation library.
 */
export function TopBar(): ReactElement {
  const currentSection = useCurrentSection();
  const prefersReducedMotion = useReducedMotion();
  const { tone: sceneTone } = useSceneTone();
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const lastScrollY = useRef(window.scrollY);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let raf = 0;
    const onScroll = (): void => {
      if (raf !== 0) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const y = window.scrollY;
        const delta = y - lastScrollY.current;
        lastScrollY.current = y;
        if (Math.abs(delta) >= DIRECTION_THRESHOLD_PX) setHidden(delta > 0);
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf !== 0) cancelAnimationFrame(raf);
    };
  }, []);

  // The mobile menu is a modal dialog: trap focus, close on Escape, lock body
  // scroll, and return focus to the toggle on close (WCAG 2.4.3).
  useEffect(() => {
    if (!menuOpen) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    menuRef.current?.querySelector<HTMLElement>('a')?.focus();

    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        return;
      }
      if (event.key !== 'Tab') return;
      const focusables = Array.from(
        menuRef.current?.querySelectorAll<HTMLElement>('a, button') ?? [],
      );
      if (focusables.length === 0) return;
      const first = focusables[0]!;
      const last = focusables[focusables.length - 1]!;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [menuOpen]);

  const inDark = isNightSection(currentSection) || sceneTone === 'night';
  const visible = prefersReducedMotion || !hidden || menuOpen;
  const borderClass = inDark ? 'border-phosphor/10' : 'border-ink/10';
  const bgClass = inDark ? 'bg-night/70' : 'bg-paper/70';
  const textClass = inDark ? 'text-phosphor' : 'text-ink';
  const contactHoverClass = inDark ? 'hover:text-phosphor' : 'hover:text-ink';

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-30 border-b backdrop-blur-sm',
          'transition-[transform,color,background-color,border-color] duration-[var(--duration-slow)]',
          visible ? 'translate-y-0' : '-translate-y-full',
          borderClass,
          bgClass,
          textClass,
        )}
      >
        <div className="mx-auto flex max-w-page items-center justify-between gap-6 px-6 py-4">
          <a
            href="#hero"
            className={cn(
              'font-display text-base no-underline transition-colors active:scale-[0.98]',
              textClass,
            )}
          >
            Alessio Brillo
          </a>
          <nav aria-label="Section navigation" className="hidden items-center gap-6 lg:flex">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                aria-current={item.section && item.section === currentSection ? 'true' : undefined}
                className={cn(
                  'font-mono text-xs uppercase tracking-widest no-underline transition-colors',
                  item.section && item.section === currentSection ? 'text-accent' : textClass,
                  'hover:text-accent active:scale-[0.98]',
                )}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            <a
              href="#contact"
              className={cn(
                'max-lg:hidden font-mono text-xs uppercase tracking-widest text-accent no-underline transition-colors active:scale-[0.98]',
                contactHoverClass,
              )}
            >
              Contact
            </a>
            <button
              ref={toggleRef}
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
              onClick={() => setMenuOpen((open) => !open)}
              className={cn(
                'flex h-11 w-11 items-center justify-center border font-mono text-xs lg:hidden',
                borderClass,
                textClass,
              )}
            >
              <span aria-hidden>{menuOpen ? '✕' : '☰'}</span>
            </button>
          </div>
        </div>
      </header>

      {menuOpen ? (
        <div
          id="mobile-menu"
          ref={menuRef}
          role="dialog"
          aria-modal="true"
          aria-label="Navigation"
          className="fixed inset-0 z-50 flex flex-col justify-center gap-2 bg-night px-6 text-phosphor lg:hidden"
        >
          <span className="mb-8 font-mono text-xs uppercase tracking-widest text-phosphor-dim">
            [ NAVIGATION ]
          </span>
          {NAV_ITEMS.map((item, index) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="flex items-baseline gap-4 py-3 font-display text-[length:var(--text-h3)] no-underline active:scale-[0.98]"
            >
              <span className="font-mono text-xs text-accent">
                {String(index + 1).padStart(2, '0')}
              </span>
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="mt-6 flex items-baseline gap-4 py-3 font-display text-[length:var(--text-h3)] text-accent no-underline"
          >
            <span className="font-mono text-xs">05</span>
            Contact
          </a>
        </div>
      ) : null}
    </>
  );
}
