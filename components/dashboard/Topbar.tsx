'use client';

import { useEffect, useState } from 'react';
import { Bell, Search, Plus, ChevronDown } from 'lucide-react';

export default function DashboardTopbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-20 flex items-center gap-3 px-4 lg:px-8 h-16 bg-white/80 backdrop-blur-xl border-b border-slate-200/70 transition-shadow ${
        scrolled ? 'shadow-sm' : ''
      }`}
    >
      <div className="flex-1 max-w-md hidden md:block">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            placeholder="Buscar projetos, READMEs, templates..."
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-700 placeholder-slate-400 focus:bg-white focus:border-[#533afd] focus:ring-2 focus:ring-[#533afd]/10 outline-none transition"
          />
        </div>
      </div>

      <div className="flex-1 md:hidden" />

      <div className="flex items-center gap-2">
        <button className="hidden sm:inline-flex items-center gap-1.5 bg-gradient-to-br from-[#533afd] to-[#2e2b8c] text-white px-3.5 py-2 rounded-xl text-sm font-semibold shadow-md shadow-[#533afd]/20 hover:-translate-y-0.5 transition">
          <Plus className="h-4 w-4" />
          Novo README
        </button>
        <button className="relative h-10 w-10 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-500 hover:text-slate-700 transition">
          <Bell className="h-4 w-4" />
          <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-[#ea2261] ring-2 ring-white" />
        </button>
        <button className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-xl hover:bg-slate-50 transition">
          <div className="h-8 w-8 rounded-full bg-gradient-to-br from-[#91bbfd] to-[#533afd] flex items-center justify-center text-white text-xs font-semibold">
            UC
          </div>
          <span className="hidden sm:block text-sm font-medium text-slate-700">Usuario</span>
          <ChevronDown className="hidden sm:block h-4 w-4 text-slate-400" />
        </button>
      </div>
    </header>
  );
}
