'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { FileText, Mail, Lock, ArrowRight, Eye, EyeOff, Sparkles, CheckCircle2 } from 'lucide-react';
import { getAnime } from '@/lib/animation-utils';
import Link from 'next/link';
import { loadTurnstile, ensureHuman, TURNSTILE_SITE_KEY } from "@/lib/turnstile-client";

export default function LoginPage() {
  const router = useRouter();
  const ref = useRef<HTMLDivElement>(null);
  const [email, setEmail] = useState('usuario@usuario.com');
  const [password, setPassword] = useState('usuario123');
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');


  useEffect(() => { loadTurnstile(); }, []);
  useEffect(() => {
    const run = async () => {
      const anime = await getAnime();
      anime({
        targets: '.login-reveal',
        opacity: [0, 1],
        translateY: [24, 0],
        duration: 800,
        delay: anime.stagger(100, { start: 200 }),
        easing: 'easeOutCubic',
      });
      anime({
        targets: '.login-blob',
        opacity: [0, 0.5],
        scale: [0.8, 1],
        duration: 2000,
        easing: 'easeOutExpo',
      });
    };
    run();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    if (typeof (e as any)?.preventDefault === "function") (e as any).preventDefault();
    const __h = await ensureHuman(); if (!__h.ok) { try { (setError as any)(__h.reason || "Verificação anti-robô falhou."); } catch {} return; }

    e.preventDefault();
    setError('');
    setLoading(true);
    setTimeout(() => {
      if (email === 'usuario@usuario.com' && password === 'usuario123') {
        router.push('/dashboard');
      } else {
        setError('Credenciais inválidas. Use usuario@usuario.com / usuario123');
        setLoading(false);
      }
    }, 700);
  };

  return (
    <main className="min-h-screen bg-[#f7f9fc] relative overflow-hidden flex items-center justify-center px-4 py-12">
      {/* Background */}
      <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-blue-50 via-blue-100 to-transparent pointer-events-none" />
      <div
        className="login-blob absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(145,187,251,0.5) 0%, transparent 70%)' }}
      />
      <div
        className="login-blob absolute -bottom-32 -right-32 w-[500px] h-[500px] rounded-full blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(249,107,238,0.3) 0%, transparent 70%)' }}
      />

      <div ref={ref} className="relative z-10 w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        {/* Left — brand panel */}
        <div className="login-reveal hidden lg:block">
          <Link href="/" className="inline-flex items-center gap-2 mb-8">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-[#533afd] to-[#2e2b8c] flex items-center justify-center shadow-lg shadow-[#533afd]/30">
              <FileText className="h-5 w-5 text-white" strokeWidth={2} />
            </div>
            <span className="text-2xl font-semibold tracking-tight text-slate-900">
              Readme<span className="text-[#533afd]">Gen</span>
            </span>
          </Link>
          <h1 className="text-4xl lg:text-5xl font-medium tracking-tight text-slate-900 leading-tight">
            Bem-vindo de volta.
            <br />
            <span className="text-[#533afd]">Sua documentação espera.</span>
          </h1>
          <p className="mt-5 text-lg text-slate-500 font-light max-w-md">
            Conecte-se e continue gerando READMEs profissionais com IA.
          </p>
          <ul className="mt-8 space-y-3">
            {['2.4M+ READMEs gerados', '48k+ desenvolvedores ativos', '28s tempo médio de geração'].map((item) => (
              <li key={item} className="flex items-center gap-2.5 text-sm text-slate-600">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Right — login card */}
        <div className="login-reveal bg-white/80 backdrop-blur-xl rounded-3xl border border-white shadow-2xl shadow-[#533afd]/10 p-8 lg:p-10">
          <div className="lg:hidden mb-6">
            <Link href="/" className="inline-flex items-center gap-2">
              <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-[#533afd] to-[#2e2b8c] flex items-center justify-center shadow-lg">
                <FileText className="h-5 w-5 text-white" strokeWidth={2} />
              </div>
              <span className="text-xl font-semibold tracking-tight text-slate-900">
                Readme<span className="text-[#533afd]">Gen</span>
              </span>
            </Link>
          </div>

          <h2 className="text-2xl font-semibold tracking-tight text-slate-900">Entrar</h2>
          <p className="mt-1 text-sm text-slate-500">
            Use as credenciais de demonstração para acessar o painel.
          </p>

          {/* Mock credentials hint */}
          <div className="mt-5 rounded-2xl bg-blue-50 border border-blue-100 p-4 text-xs text-slate-700">
            <p className="font-semibold text-[#533afd] mb-1 flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5" /> Credenciais de demonstração
            </p>
            <p>Email: <code className="font-mono bg-white px-1.5 py-0.5 rounded">usuario@usuario.com</code></p>
            <p className="mt-1">Senha: <code className="font-mono bg-white px-1.5 py-0.5 rounded">usuario123</code></p>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 placeholder-slate-400 focus:border-[#533afd] focus:ring-2 focus:ring-[#533afd]/20 outline-none transition"
                  placeholder="voce@empresa.com"
                  required
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">Senha</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type={show ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-10 py-3 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 placeholder-slate-400 focus:border-[#533afd] focus:ring-2 focus:ring-[#533afd]/20 outline-none transition"
                  placeholder="••••••••"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShow(!show)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  aria-label="toggle password"
                >
                  {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center gap-2 text-slate-600">
                <input type="checkbox" defaultChecked className="rounded border-slate-300 text-[#533afd] focus:ring-[#533afd]" />
                Lembrar de mim
              </label>
              <a href="#" className="text-[#533afd] hover:underline">Esqueceu a senha?</a>
            </div>

            {error && (
              <div className="rounded-xl bg-red-50 border border-red-100 px-4 py-3 text-xs text-red-600">
                {error}
              </div>
            )}

            {TURNSTILE_SITE_KEY && (
              <div className="cf-turnstile" data-sitekey={TURNSTILE_SITE_KEY} data-theme="auto" data-language="pt-br" data-size="flexible" />
            )}
            <button
              type="submit"
              disabled={loading}
              className="group w-full bg-gradient-to-br from-[#533afd] via-[#665efd] to-[#b9b9f9] text-white py-3.5 rounded-xl font-semibold text-sm shadow-lg shadow-[#533afd]/30 hover:shadow-xl hover:shadow-[#533afd]/40 hover:-translate-y-0.5 transition flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {loading ? (
                <span className="h-4 w-4 rounded-full border-2 border-white/40 border-t-white animate-spin" />
              ) : (
                <>
                  Entrar no painel
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </>
              )}
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-slate-500">
            Não tem conta?{' '}
            <Link href="/pricing" className="text-[#533afd] font-medium hover:underline">
              Comece grátis
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
