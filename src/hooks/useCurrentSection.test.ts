import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useCurrentSection } from '@/hooks/useCurrentSection';
import { SECTION_ORDER } from '@/lib/flight-profile';

let notify: (entries: ReadonlyArray<{ id: string; isIntersecting: boolean }>) => void;
let options: IntersectionObserverInit | undefined;
const observe = vi.fn();
const disconnect = vi.fn();

class MockIntersectionObserver {
  observe = observe;
  disconnect = disconnect;

  constructor(callback: IntersectionObserverCallback, init?: IntersectionObserverInit) {
    options = init;
    notify = (entries) =>
      callback(
        entries.map(({ id, isIntersecting }) => ({
          target: document.getElementById(id)!,
          isIntersecting,
        })) as unknown as IntersectionObserverEntry[],
        this as unknown as IntersectionObserver,
      );
  }
}

describe('useCurrentSection', () => {
  beforeEach(() => {
    observe.mockClear();
    disconnect.mockClear();
    document.body.innerHTML = SECTION_ORDER.map((id) => `<section id="${id}"></section>`).join('');
    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);
  });

  afterEach(() => {
    document.body.innerHTML = '';
    vi.unstubAllGlobals();
  });

  it('watches every section against a line 40% down the viewport', () => {
    const { result } = renderHook(() => useCurrentSection());
    expect(result.current).toBeNull();
    expect(observe).toHaveBeenCalledTimes(SECTION_ORDER.length);
    expect(options?.rootMargin).toBe('-40% 0px -59% 0px');
  });

  it('follows the section that crosses the line, not the one leaving it', () => {
    const { result } = renderHook(() => useCurrentSection());
    act(() => notify([{ id: 'about', isIntersecting: true }]));
    expect(result.current).toBe('about');
    act(() =>
      notify([
        { id: 'projects', isIntersecting: true },
        { id: 'about', isIntersecting: false },
      ]),
    );
    expect(result.current).toBe('projects');
  });

  it('stops observing on unmount', () => {
    renderHook(() => useCurrentSection()).unmount();
    expect(disconnect).toHaveBeenCalled();
  });
});
