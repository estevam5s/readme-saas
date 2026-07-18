'use client';

import { useEffect, useState } from 'react';
import { Menu, X, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';

const navLinks = [
  { label: 'Recursos', href: '#recursos' },
  { label: 'Demonstração', href: '#demonstracao' },
  { label: 'Como funciona', href: '#como-funciona' },
  { label: 'Integrações', href: '#integracoes' },
  { label: 'Preços', href: '#faq' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'py-2'
          : 'py-4'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav
          className={`flex items-center justify-between rounded-pill transition-all duration-500 ${
            scrolled
              ? 'glass shadow-[0_8px_30px_rgba(0,0,0,0.06)] px-4 py-2'
              : 'px-2 py-2'
          }`}
        >
          <a href="#" className="flex items-center gap-2 group">
            <div className="relative h-9 w-9 rounded-xl bg-gradient-to-br from-[#533afd] to-[#2e2b8c] flex items-center justify-center shadow-lg shadow-[#533afd]/30 transition-transform duration-300 group-hover:scale-105">
              <FileText className="h-5 w-5 text-white" strokeWidth={2} />
              <div className="absolute inset-0 rounded-xl bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <span className="text-lg font-medium tracking-tight text-ink">
              Readme<span className="text-[#533afd]">Gen</span>
            </span>
          </a>

          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-4 py-2 text-sm text-ink-secondary hover:text-ink rounded-pill hover:bg-canvas-soft transition-all duration-300"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-2">
            <Button
              variant="ghost"
              className="text-ink-secondary hover:text-ink rounded-pill"
              asChild
            >
              <a href="#">Entrar</a>
            </Button>
            <Button
              className="rounded-pill bg-[#533afd] hover:bg-[#4434d4] text-white shadow-lg shadow-[#533afd]/25 transition-all duration-300 hover:shadow-xl hover:shadow-[#533afd]/30 hover:-translate-y-0.5"
              asChild
            >
              <a href="#cta-final">Começar grátis</a>
            </Button>
          </div>

          <button
            className="md:hidden p-2 text-ink"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </nav>

        {open && (
          <div className="md:hidden mt-2 glass rounded-2xl p-4 shadow-xl">
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="px-4 py-3 text-sm text-ink-secondary hover:text-ink hover:bg-canvas-soft rounded-xl transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <div className="h-px bg-hairline my-2" />
              <Button
                className="rounded-pill bg-[#533afd] hover:bg-[#4434d4] text-white w-full"
                asChild
              >
                <a href="#cta-final" onClick={() => setOpen(false)}>
                  Começar grátis
                </a>
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
