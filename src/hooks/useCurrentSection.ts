import { useEffect, useState } from 'react';
import { SECTION_ORDER } from '@/lib/flight-profile';
import type { SectionId } from '@/types/domain';

/**
 * The section under the reading line, 40% down the viewport, or `null` before
 * the first observation. A line works for sections of any height; comparing
 * visible shares made a tall section lose to a short neighbour.
 */
export function useCurrentSection(): SectionId | null {
  const [active, setActive] = useState<SectionId | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id as SectionId);
        }
      },
      { rootMargin: '-40% 0px -59% 0px' },
    );
    for (const id of SECTION_ORDER) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, []);

  return active;
}
