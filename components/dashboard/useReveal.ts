'use client';

import { useEffect, useRef, useState } from 'react';
import { getAnime } from '@/lib/animation-utils';

/**
 * Hook that triggers an anime.js staggered reveal on any
 * elements matching the given selector when scrolled into view.
 */
export function useReveal<T extends HTMLElement = HTMLDivElement>(
  selector: string = '.reveal-card',
  options: { threshold?: number; translateY?: number; stagger?: number; duration?: number } = {}
) {
  const { threshold = 0.1, translateY = 24, stagger = 60, duration = 600 } = options;
  const ref = useRef<T>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(async (entries) => {
      if (entries[0].isIntersecting && !started) {
        setStarted(true);
        const anime = await getAnime();
        anime({
          targets: el.querySelectorAll(selector),
          opacity: [0, 1],
          translateY: [translateY, 0],
          duration,
          delay: anime.stagger(stagger),
          easing: 'easeOutCubic',
        });
        observer.disconnect();
      }
    }, { threshold });
    observer.observe(el);
    return () => observer.disconnect();
  }, [selector, threshold, translateY, stagger, duration, started]);

  return ref;
}

/**
 * Hook for a simple count-up animation triggered on scroll.
 */
export function useCountUp(target: number, start: boolean, duration = 1800) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - t0) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.floor(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, start, duration]);
  return value;
}
