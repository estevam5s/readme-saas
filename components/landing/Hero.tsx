'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ChevronRight, FileText, Sparkles, Play, ArrowRight } from 'lucide-react';
import { getAnime } from '@/lib/animation-utils';

export default function Hero() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const dashRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 768px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // Load animation — timeline-driven entrance
  useEffect(() => {
    const run = async () => {
      const anime = await getAnime();
      const tl = anime.createTimeline({
        defaults: { easing: 'easeOutCubic', duration: 900 },
      });

      tl.add({
        targets: '.hero-header',
        opacity: [0, 1],
        translateY: [-24, 0],
        duration: 800,
      })
        .add(
          {
            targets: '.hero-badge',
            opacity: [0, 1],
            translateY: [20, 0],
            scale: [0.92, 1],
            duration: 700,
          },
          '-=400'
        )
        .add(
          {
            targets: '.hero-headline .word',
            opacity: [0, 1],
            translateY: [40, 0],
            rotateX: [-40, 0],
            duration: 1000,
            delay: anime.stagger(80),
            easing: 'easeOutExpo',
          },
          '-=300'
        )
        .add(
          {
            targets: '.hero-sub',
            opacity: [0, 1],
            translateY: [20, 0],
            duration: 700,
          },
          '-=500'
        )
        .add(
          {
            targets: '.hero-cta',
            opacity: [0, 1],
            translateY: [20, 0],
            scale: [0.95, 1],
            delay: anime.stagger(120),
            duration: 600,
          },
          '-=400'
        )
        .add(
          {
            targets: '.hero-frame',
            opacity: [0, 1],
            translateY: [80, 0],
            scale: [0.94, 1],
            duration: 1400,
            easing: 'easeOutExpo',
          },
          '-=300'
        )
        .add(
          {
            targets: '.hero-frame-inner',
            opacity: [0, 1],
            scale: [0.96, 1],
            duration: 1000,
            easing: 'easeOutExpo',
          },
          '-=900'
        );

      // Floating accent shapes
      anime({
        targets: '.hero-blob',
        translateY: [0, -18],
        translateX: [0, 8],
        opacity: [0, 0.5],
        duration: 4000,
        direction: 'alternate',
        loop: true,
        easing: 'easeInOutSine',
        delay: anime.stagger(600),
      });
    };
    run();
  }, []);

  // Scroll-driven parallax + scale on dashboard frame
  useEffect(() => {
    let raf = 0;
    const onScroll = async () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(async () => {
        const el = dashRef.current;
        const section = timelineRef.current;
        if (!el || !section) return;
        const rect = section.getBoundingClientRect();
        const vh = window.innerHeight;
        // progress 0 at top of section entering viewport, 1 when fully scrolled past
        const progress = Math.min(Math.max((vh - rect.top) / (vh + rect.height), 0), 1);
        const translateY = progress * 40;
        const scale = 1 - progress * 0.04;
        const rotateX = progress * 4;
        el.style.transform = `translateY(${translateY}px) scale(${scale}) perspective(1400px) rotateX(${rotateX}deg)`;
        el.style.filter = `blur(${progress * 1.5}px)`;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Mouse parallax on dashboard frame
  useEffect(() => {
    const el = dashRef.current;
    if (!el || isMobile) return;
    const handleMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      el.style.setProperty('--rx', `${-y * 3}deg`);
      el.style.setProperty('--ry', `${x * 4}deg`);
    };
    const handleLeave = () => {
      el.style.setProperty('--rx', '0deg');
      el.style.setProperty('--ry', '0deg');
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
  }, [isMobile]);

  const headlineWords = ['Escreva', 'documentações', 'perfeitas', 'em', 'segundos.'];

  return (
    <section
      ref={timelineRef}
      className="min-h-screen bg-[#f7f9fc] text-[#1e293b] relative overflow-hidden flex flex-col items-center"
    >
      {/* Soft background gradient wash */}
      <div className="absolute top-0 left-0 w-full h-[600px] bg-gradient-to-b from-blue-50 via-blue-100 to-transparent opacity-100 pointer-events-none" />

      {/* Decorative blurred ribbons (from hero.md SVG aesthetic) */}
      <div
        className="hero-blob absolute -top-32 -left-24 w-[420px] h-[420px] rounded-full blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(145,187,251,0.55) 0%, transparent 70%)' }}
      />
      <div
        className="hero-blob absolute top-10 -right-32 w-[480px] h-[480px] rounded-full blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(249,107,238,0.3) 0%, transparent 70%)' }}
      />
      <div
        className="hero-blob absolute bottom-0 left-1/3 w-[380px] h-[380px] rounded-full blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(83,58,253,0.25) 0%, transparent 70%)' }}
      />

      {/* Header */}
      {!isMobile && (
        <header className="hero-header relative z-10 w-full max-w-7xl mx-auto p-2 mt-4" style={{ opacity: 0 }}>
          <div className="bg-white/80 backdrop-blur-xl p-2 rounded-2xl border border-white shadow-lg shadow-blue-500/10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-[#533afd] to-[#2e2b8c] flex items-center justify-center shadow-lg shadow-[#533afd]/30">
                <FileText className="h-5 w-5 text-white" strokeWidth={2} />
              </div>
              <span className="text-xl font-semibold tracking-tight text-slate-900">
                Readme<span className="text-[#533afd]">Gen</span>
              </span>
            </div>
            <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-neutral-500">
              <a href="#recursos" className="hover:text-[#533afd] transition">Recursos</a>
              <a href="#demonstracao" className="hover:text-[#533afd] transition">Demonstração</a>
              <a href="#como-funciona" className="hover:text-[#533afd] transition">Como funciona</a>
              <a href="#integracoes" className="hover:text-[#533afd] transition">Integrações</a>
              <a href="/pricing" className="hover:text-[#533afd] transition">Preços</a>
            </nav>
            <div className="flex items-center gap-2">
              <a
                href="/login"
                className="hidden md:inline-flex text-sm font-medium text-slate-700 hover:text-[#533afd] px-3 py-2 rounded-lg transition"
              >
                Entrar
              </a>
              <a
                href="/login"
                className="bg-neutral-900 text-white px-3 py-2.5 flex gap-1 items-center rounded-xl font-semibold text-sm hover:bg-black transition shadow-[inset_2px_2px_5px_0px_rgba(0,0,0,0.5),inset_-2px_-2px_6px_1px_rgba(80,78,78,0.5)]"
              >
                Começar grátis <ChevronRight size={18} />
              </a>
            </div>
          </div>
        </header>
      )}

      {/* Mobile header */}
      {isMobile && (
        <div className="flex gap-4 justify-between items-center px-5 w-full pt-4 relative z-10">
          <div className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-[#533afd] to-[#2e2b8c] flex items-center justify-center shadow-lg">
              <FileText className="h-5 w-5 text-white" strokeWidth={2} />
            </div>
            <span className="text-lg font-semibold tracking-tight text-slate-900">
              Readme<span className="text-[#533afd]">Gen</span>
            </span>
          </div>
          <a
            href="/login"
            className="bg-neutral-900 text-white px-3 py-2.5 flex gap-1 items-center rounded-xl font-bold text-sm hover:bg-black transition shadow-[inset_2px_2px_5px_0px_rgba(0,0,0,0.5),inset_-2px_-2px_6px_1px_rgba(80,78,78,0.5)]"
          >
            Começar <ChevronRight size={18} />
          </a>
        </div>
      )}

      {/* Hero content */}
      <div className="relative z-10 text-center pt-20 pb-12 px-4 flex flex-col gap-6">
        <div
          className="hero-badge bg-white w-fit mx-auto text-black px-1.5 py-1 rounded-full inline-flex items-center gap-2 shadow-lg shadow-blue-500/20 border-2 border-white"
          style={{ opacity: 0 }}
        >
          <span className="bg-gradient-to-br from-[#533afd] to-[#665efd] text-white px-2 py-0.5 rounded-full text-xs font-medium uppercase tracking-widest">
            Novo
          </span>
          <span className="text-sm font-medium pr-2">
            IA generativa v2.4 disponível
          </span>
        </div>

        <h1
          className="hero-headline sm:text-6xl text-5xl md:text-7xl lg:text-8xl font-medium tracking-tight text-neutral-900 max-w-6xl leading-[1.05]"
          style={{ perspective: '800px' }}
        >
          {headlineWords.map((w, i) => (
            <span key={i} className="inline-block overflow-hidden align-top mr-[0.25em]">
              <span
                className="word inline-block"
                style={{ opacity: 0, transformStyle: 'preserve-3d' }}
              >
                {w}
              </span>
            </span>
          ))}
          <br />
          <span className="text-[#533afd]">utilizando IA.</span>
        </h1>

        <p className="hero-sub text-xl md:text-2xl text-neutral-500 font-light max-w-3xl mx-auto leading-relaxed px-4" style={{ opacity: 0 }}>
          O Gerador Inteligente de README.md analisa seu repositório, entende a
          arquitetura e produz documentação profissional para APIs, bibliotecas,
          microsserviços e projetos open source.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="/login"
            className="hero-cta group px-6 py-3 bg-gradient-to-br from-[#533afd] via-[#665efd] to-[#b9b9f9] text-white text-lg rounded-xl shadow-lg shadow-[#533afd]/30 transition hover:shadow-xl hover:shadow-[#533afd]/40 hover:-translate-y-0.5 flex items-center justify-center gap-2 border border-[#533afd]"
            style={{ opacity: 0 }}
          >
            <Sparkles className="h-5 w-5" />
            Gerar meu README
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#demonstracao"
            className="hero-cta px-6 py-3 bg-gradient-to-br from-neutral-50 via-neutral-100 to-neutral-300 text-black text-lg rounded-xl shadow-sm transition hover:-translate-y-0.5 flex items-center justify-center gap-2 border border-neutral-300"
            style={{ opacity: 0 }}
          >
            <Play className="h-4 w-4" />
            Ver demonstração
          </a>
        </div>

        <p className="hero-cta text-xs text-neutral-400" style={{ opacity: 0 }}>
          Sem cartão de crédito · 5 READMEs grátis · Pronto em 30 segundos
        </p>
      </div>

      {/* Dashboard UI frame */}
      <div className="w-full max-w-7xl mx-auto rounded-xl relative mt-6 px-4 pb-16">
        <div
          className="hero-frame rounded-2xl bg-white/50 backdrop-blur-lg p-4 border border-white/60 shadow-2xl shadow-[#533afd]/10"
          style={{ opacity: 0 }}
        >
          <div
            ref={dashRef}
            className="hero-frame-inner rounded-2xl bg-white border border-hairline overflow-hidden shadow-xl"
            style={{
              opacity: 0,
              transformStyle: 'preserve-3d',
              transform: 'perspective(1400px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))',
              transition: 'transform 0.2s ease-out',
            }}
          >
            <HeroMockup />
          </div>
        </div>
      </div>
    </section>
  );
}

/* Inline dashboard mockup — a miniature of the real dashboard */
function HeroMockup() {
  const lines = [
    '# NeuralAPI',
    'Plataforma de inferência em tempo real para LLMs.',
    '## Recursos',
    '- Latência abaixo de 80ms',
    '- Streaming SSE nativo',
    '- Auto-scaling horizontal',
    '## Início rápido',
    '```bash',
    'npm install @neural/api',
    '```',
  ];
  return (
    <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] min-h-[420px]">
      {/* Mini sidebar */}
      <div className="hidden md:flex flex-col bg-[#0d253d] text-white/80 p-3 gap-1 text-xs">
        <div className="flex items-center gap-2 px-2 py-2 mb-2">
          <div className="h-6 w-6 rounded-lg bg-gradient-to-br from-[#533afd] to-[#2e2b8c]" />
          <span className="font-semibold text-white">ReadmeGen</span>
        </div>
        {['Dashboard', 'Projetos', 'Gerar README', 'Templates', 'Integrações', 'Equipe', 'Analytics', 'Configurações'].map((item, i) => (
          <div
            key={item}
            className={`px-2 py-1.5 rounded-lg flex items-center gap-2 ${
              i === 0 ? 'bg-white/10 text-white' : 'hover:bg-white/5'
            }`}
          >
            <div className="h-1.5 w-1.5 rounded-full bg-current opacity-60" />
            {item}
          </div>
        ))}
      </div>

      {/* Main pane */}
      <div className="grid grid-cols-1 md:grid-cols-2 min-h-[420px]">
        {/* Editor */}
        <div className="p-4 bg-[#0d253d] font-mono text-[11px] text-white/90 overflow-hidden">
          <div className="flex items-center gap-2 mb-3 text-white/40 text-[9px] uppercase tracking-wider">
            <FileText className="h-3 w-3" /> README.md
          </div>
          <div className="space-y-1">
            {lines.map((l, i) => (
              <div
                key={i}
                className={
                  l.startsWith('# ')
                    ? 'text-[#91bbfd] text-sm font-semibold'
                    : l.startsWith('## ')
                    ? 'text-[#91bbfd] font-medium mt-2'
                    : l.startsWith('- ')
                    ? 'text-[#f96bee]'
                    : l.startsWith('```')
                    ? 'text-emerald-400/80'
                    : 'text-white/70'
                }
              >
                {l}
              </div>
            ))}
            <span className="inline-block w-1.5 h-3 bg-white/80 animate-pulse" />
          </div>
        </div>

        {/* Preview */}
        <div className="p-5 bg-white overflow-hidden">
          <div className="flex items-center gap-2 mb-3 text-[9px] uppercase tracking-wider text-neutral-400">
            <Sparkles className="h-3 w-3" /> Preview
          </div>
          <div className="space-y-2">
            <h1 className="text-xl font-bold text-slate-900">NeuralAPI</h1>
            <div className="flex gap-1">
              <span className="text-[10px] bg-blue-50 text-blue-700 border border-blue-200 rounded px-1.5 py-0.5">v2.4.0</span>
              <span className="text-[10px] bg-emerald-50 text-emerald-700 border border-emerald-200 rounded px-1.5 py-0.5">MIT</span>
            </div>
            <p className="text-xs text-slate-600">Plataforma de inferência em tempo real para LLMs.</p>
            <h2 className="text-sm font-semibold text-slate-900 mt-3 pb-1 border-b border-slate-100">Recursos</h2>
            <div className="space-y-1 text-xs text-slate-600">
              <div className="flex items-center gap-1.5"><div className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Latência abaixo de 80ms</div>
              <div className="flex items-center gap-1.5"><div className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Streaming SSE nativo</div>
              <div className="flex items-center gap-1.5"><div className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Auto-scaling horizontal</div>
            </div>
            <pre className="text-[10px] bg-slate-900 text-emerald-400 p-2 rounded mt-2">npm install @neural/api</pre>
          </div>
        </div>
      </div>
    </div>
  );
}
