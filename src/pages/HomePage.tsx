import { Suspense, lazy, useEffect, type ReactElement } from 'react';
import { useLocation } from 'react-router-dom';
import { TopBar } from '@/components/navigation/TopBar';
import { AltitudeGauge } from '@/components/navigation/AltitudeGauge';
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

/**
 * Honours a `#section` in the first URL. The router looks for the target before
 * the lazy scene has mounted; this runs once the sections exist. Later
 * navigations (key other than `default`) are the router's job.
 */
function InitialHash(): null {
  const { hash, key } = useLocation();
  useEffect(() => {
    if (key === 'default' && hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash, key]);
  return null;
}

/**
 * The single page (ADR-0010, ADR-0030). One `TonalScene` backdrop spans the
 * page: paper, night under Projects, paper again under Beyond. Contact lands on
 * its own solid night outside the scene. The top bar and gauge live inside it
 * so they can read the live tone (ADR-0011). The scene is lazy-loaded; its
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
            <AltitudeGauge />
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
