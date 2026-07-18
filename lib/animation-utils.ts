'use client';

import { useEffect, useRef } from 'react';

type AnimeInstance = {
  add: (config: any) => AnimeInstance;
  finished: Promise<void>;
};

type AnimeFunc = {
  (config: any): any;
  stagger: (value: number | string, opts?: any) => any;
  createTimeline: (opts?: any) => any;
};

let animeLib: AnimeFunc | null = null;

export async function getAnime(): Promise<AnimeFunc> {
  if (animeLib) return animeLib;
  const mod: any = await import('animejs');
  const animate = mod.animate;
  const stagger = mod.stagger;
  const createTimeline = mod.createTimeline;
  // Wrap v4 `animate` to accept v3-style { targets, ... } config
  const wrapper: any = (config: any) => {
    if (!config || typeof config !== 'object' || !config.targets) {
      return animate(config);
    }
    const { targets, ...rest } = config;
    return animate(targets, rest);
  };
  wrapper.stagger = stagger;
  wrapper.createTimeline = (opts?: any) => {
    const tl = createTimeline(opts);
    const origAdd = tl.add.bind(tl);
    tl.add = (config: any, position?: any) => {
      if (config && typeof config === 'object' && config.targets) {
        const { targets, ...rest } = config;
        return origAdd(targets, rest, position);
      }
      return origAdd(config, position);
    };
    return tl;
  };
  animeLib = wrapper;
  return wrapper;
}

export function useScrollReveal<T extends HTMLElement = HTMLDivElement>(
  options: {
    threshold?: number;
    translateY?: number;
    duration?: number;
    delay?: number;
    stagger?: number;
    once?: boolean;
  } = {}
) {
  const {
    threshold = 0.15,
    translateY = 28,
    duration = 800,
    delay = 0,
    stagger = 0,
    once = true,
  } = options;

  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let triggered = false;

    const observer = new IntersectionObserver(
      async (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && (!once || !triggered)) {
            triggered = true;
            const anime = await getAnime();
            const targets = stagger
              ? el.querySelectorAll('[data-reveal]')
              : el;
            anime({
              targets,
              opacity: [0, 1],
              translateY: [translateY, 0],
              duration,
              delay: stagger ? anime.stagger(stagger, { start: delay }) : delay,
              easing: 'easeOutCubic',
            });
            if (once) observer.unobserve(el);
          } else if (!entry.isIntersecting && !once) {
            triggered = false;
          }
        }
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, translateY, duration, delay, stagger, once]);

  return ref;
}

export function useMouseParallax<T extends HTMLElement = HTMLDivElement>(
  strength: number = 20
) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const handleMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      el.style.transform = `translate3d(${x * strength}px, ${y * strength}px, 0)`;
    };

    const handleLeave = () => {
      el.style.transform = 'translate3d(0, 0, 0)';
    };

    const parent = el.parentElement;
    if (parent) {
      parent.addEventListener('mousemove', handleMove);
      parent.addEventListener('mouseleave', handleLeave);
      return () => {
        parent.removeEventListener('mousemove', handleMove);
        parent.removeEventListener('mouseleave', handleLeave);
      };
    }
  }, [strength]);

  return ref;
}

export function useCountUp(
  target: number,
  options: { duration?: number; start: boolean; suffix?: string; prefix?: string } = { start: false }
) {
  const { duration = 2000, start, suffix = '', prefix = '' } = options;
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!start || !ref.current) return;
    let raf: number;
    const startTime = performance.now();
    const animate = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.floor(target * eased);
      if (ref.current) {
        ref.current.textContent = `${prefix}${value.toLocaleString('en-US')}${suffix}`;
      }
      if (progress < 1) raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [target, duration, start, suffix, prefix]);

  return ref;
}
