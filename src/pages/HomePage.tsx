import { Suspense, lazy, useEffect, useRef, type ReactElement } from 'react';
import { NavigationType, useLocation, useNavigationType } from 'react-router-dom';
import { TopBar } from '@/components/navigation/TopBar';
import { Footer } from '@/components/ui/Footer';
import { Hero } from '@/sections/Hero';
import { About } from '@/sections/About';
import { Projects } from '@/sections/Projects';
import { Beyond } from '@/sections/Beyond';
import { useCopy } from '@/hooks/useCopy';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { localizedPath, useLocale } from '@/lib/locale';
import { canonicalOrigin } from '@/lib/site';
import { Contact } from '@/sections/Contact';

const TonalScene = lazy(() =>
  import('@/components/ascent/TonalScene').then((m) => ({ default: m.TonalScene })),
);

/** The first history entry has key `default` on load and again on back; this tells them apart. */
let homeSeen = false;

/**
 * Honours a `#section` when the home mounts, from a first URL or a link on another
 * page: the router looks for the target before the lazy scene exists. Back and
 * forward keep their restored position, and links within the page are the router's
 * job, so this runs on mount only.
 */
function InitialHash(): null {
  const { hash, key } = useLocation();
  const isPop = useNavigationType() === NavigationType.Pop;
  const restored = isPop && (key !== 'default' || homeSeen);
  const target = useRef(restored ? '' : hash.slice(1));
  useEffect(() => {
    homeSeen = true;
    if (target.current) document.getElementById(target.current)?.scrollIntoView();
  }, []);
  return null;
}

/**
 * The single page (ADR-0010, ADR-0030). One `TonalScene` backdrop spans the
 * page: paper, night under Projects, paper again under Beyond. Contact lands on
 * its own solid night outside the scene. The top bar lives inside it
 * so it can read the live tone (ADR-0011). The scene is lazy-loaded; its
 * fallback paints paper, so nothing flashes before the engine mounts.
 */
export function HomePage(): ReactElement {
  const copy = useCopy();
  const locale = useLocale();
  const origin = canonicalOrigin();
  useDocumentMeta({
    title: copy.homeTitle,
    description: copy.tagline,
    canonical: origin ? `${origin}${localizedPath(locale, '/')}` : undefined,
  });

  return (
    <>
      <a href="#main-content" className="skip-link">
        {copy.skip}
      </a>
      <main id="main-content">
        <Suspense fallback={<div aria-hidden className="fixed inset-0 -z-10 bg-paper" />}>
          <TonalScene>
            <TopBar />
            <Hero surface="scene" />
            <About surface="scene" />
            <Projects surface="scene" />
            <Beyond surface="scene" />
            <InitialHash />
          </TonalScene>
        </Suspense>
        <Contact />
      </main>
      <Footer />
    </>
  );
}
