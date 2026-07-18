'use client';

import { useEffect, useRef } from 'react';
import { getAnime } from '@/lib/animation-utils';

const companies = [
  'Vercel', 'Stripe', 'Linear', 'Supabase', 'Resend',
  'Clerk', 'Notion', 'Framer', 'Warp', 'GitHub',
];

export default function LogoCloud() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(async (entries) => {
      if (entries[0].isIntersecting) {
        const anime = await getAnime();
        anime({
          targets: '.logo-item',
          opacity: [0, 1],
          translateY: [12, 0],
          duration: 600,
          delay: anime.stagger(80),
          easing: 'easeOutCubic',
        });
        observer.disconnect();
      }
    }, { threshold: 0.3 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative py-16 border-y border-hairline bg-canvas-soft/50">
      <div ref={ref} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-medium uppercase tracking-[0.2em] text-ink-mute mb-10">
          Empresas que confiam em documentação gerada por IA
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6 lg:gap-x-16">
          {companies.map((name) => (
            <div
              key={name}
              className="logo-item text-xl lg:text-2xl font-light text-ink-mute/70 hover:text-ink transition-colors duration-300 cursor-default tracking-tight"
              style={{ opacity: 0 }}
            >
              {name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
