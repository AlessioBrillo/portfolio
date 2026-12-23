import { useEffect, useRef, useState, type ReactElement } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useSceneTone } from '@/components/ascent/tone-context';
import { useCopy } from '@/hooks/useCopy';
import { useCurrentSection } from '@/hooks/useCurrentSection';
import { SECTION_ORDER } from '@/lib/flight-profile';
import { localizedPath, stripLocale, useLocale } from '@/lib/locale';
import { isNightSection } from '@/lib/section-tone';
import { LEGAL_ROUTES } from '@/lib/legal';
import { SITE } from '@/lib/site';
import { cn } from '@/lib/utils';
import type { SectionId } from '@/types/domain';

const number = (index: number): string => String(index).padStart(2, '0');

/**
 * The one navigation of the site, on every page (ADR-0035): the numbered list on
 * wide screens, the current section plus a menu on narrow ones. On the home it
 * observes the section and follows the live scene tone (ADR-0011). Elsewhere the
 * page passes `section` (`null` when it belongs to none) and sets its own tone.
 */
export function TopBar({ section }: { section?: SectionId | null }): ReactElement {
  const copy = useCopy();
  const locale = useLocale();
  const { pathname } = useLocation();
  const observed = useCurrentSection() ?? 'hero';
  const onHome = section === undefined;
  const currentSection = onHome ? observed : section;
  const { tone: sceneTone } = useSceneTone();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // The menu is a modal dialog: trap focus, close on Escape, lock body scroll,
  // and return focus to the toggle on close (WCAG 2.4.3).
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
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus({ preventScroll: true });
    };
  }, [menuOpen]);

  const inDark = (onHome && isNightSection(currentSection)) || sceneTone === 'night';
  const borderClass = inDark ? 'border-phosphor/10' : 'border-ink/10';
  const textClass = inDark ? 'text-phosphor' : 'text-ink';
  const otherLocale = locale === 'it' ? 'en' : 'it';
  const home = localizedPath(locale, '/');
  // The legal pages hold both languages in one document.
  const bilingual = LEGAL_ROUTES.some((route) => route.path === pathname);
  const languageHash = onHome && currentSection !== 'hero' ? `#${currentSection}` : '';

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-30 border-b transition-colors duration-[var(--duration-slow)]',
          borderClass,
          inDark ? 'bg-night' : 'bg-paper',
          textClass,
        )}
      >
        <div className="mx-auto flex h-16 max-w-page items-center justify-between gap-6 px-6">
          <Link
            to={`${home}#hero`}
            className={cn('font-display text-base no-underline', textClass)}
          >
            {SITE.name}
          </Link>
          <nav aria-label={copy.navLabel} className="hidden items-center gap-6 lg:flex">
            {SECTION_ORDER.slice(1).map((id, index) => (
              <Link
                key={id}
                to={`${home}#${id}`}
                aria-current={id === currentSection ? 'true' : undefined}
                className={cn(
                  'border-b-2 py-1 font-mono text-xs uppercase tracking-widest no-underline transition-colors hover:text-accent',
                  id === currentSection ? 'border-accent' : 'border-transparent',
                  textClass,
                )}
              >
                {number(index + 1)} {copy.nav[id]}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            {bilingual ? null : (
              <Link
                to={`${localizedPath(otherLocale, stripLocale(pathname))}${languageHash}`}
                hrefLang={otherLocale}
                lang={otherLocale}
                aria-label={copy.switchLanguage}
                className={cn(
                  'inline-flex h-11 min-w-11 items-center justify-center font-mono text-xs uppercase tracking-widest no-underline hover:text-accent',
                  textClass,
                )}
              >
                {otherLocale}
              </Link>
            )}
            <button
              type="button"
              aria-expanded={menuOpen}
              aria-controls="section-menu"
              aria-label={
                currentSection ? `${copy.openMenu}. ${copy.nav[currentSection]}` : copy.openMenu
              }
              onClick={() => setMenuOpen(true)}
              className={cn(
                'flex h-11 items-center gap-3 border px-3 font-mono text-xs uppercase tracking-wider lg:hidden',
                borderClass,
                textClass,
              )}
            >
              {currentSection ? (
                <>
                  <span className="max-sm:hidden">
                    {number(SECTION_ORDER.indexOf(currentSection))} · {copy.nav[currentSection]}
                  </span>
                  <span className="sm:hidden">{copy.nav[currentSection]}</span>
                </>
              ) : null}
              <span aria-hidden>☰</span>
            </button>
          </div>
        </div>
      </header>

      {menuOpen ? (
        <div
          id="section-menu"
          ref={menuRef}
          role="dialog"
          aria-modal="true"
          aria-label={copy.navLabel}
          className="fixed inset-0 z-50 flex flex-col justify-center gap-2 overflow-y-auto bg-night px-6 text-phosphor lg:hidden"
        >
          {SECTION_ORDER.map((id, index) => (
            <Link
              key={id}
              to={`${home}#${id}`}
              onClick={() => setMenuOpen(false)}
              aria-current={id === currentSection ? 'true' : undefined}
              className={cn(
                'flex items-baseline gap-4 border-l-2 py-3 pl-4 font-display text-[length:var(--text-h3)] text-phosphor no-underline',
                id === currentSection ? 'border-accent' : 'border-transparent',
              )}
            >
              <span className="font-mono text-xs text-phosphor-dim">{number(index)}</span>
              {copy.nav[id]}
            </Link>
          ))}
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            className="mt-6 flex h-11 items-center self-start border border-phosphor/20 px-4 font-mono text-xs uppercase tracking-widest"
          >
            {copy.closeMenu}
          </button>
        </div>
      ) : null}
    </>
  );
}
