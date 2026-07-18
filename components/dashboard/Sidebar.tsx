'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard, BarChart3, FolderGit2, FolderPlus, Copy, Archive,
  Star, History, GitCompare, FileText, Eye, MousePointerClick, Save,
  LayoutTemplate, Sparkles, Upload, Github,
  Gitlab, Box, Code2, Boxes, Languages, Layers, Package,
  Wand2, RefreshCw, CheckCircle2, Expand, AlignLeft,
  Type, BadgeCheck, Cpu, Download, Settings2,
  Building2, FlaskConical, HelpCircle, ShieldAlert, BookOpen, Users,
  GitBranch, FileCode2, Network, Workflow, Table, Image, ImageIcon,
  Gauge, Lightbulb, Link2, Search as SearchIcon, Share2, Link as LinkIcon,
  MessagesSquare, Lock, Building, FileDown, GitPullRequest,
  Zap, Webhook, Plug, Bell, User,
  CreditCard, ScrollText, Settings, LogOut, ChevronLeft, ChevronRight,
  Send, ClipboardList, BookMarked, Shield, Brain,
} from 'lucide-react';
import { getAnime } from '@/lib/animation-utils';

type NavItem = { label: string; href: string; icon: any; badge?: string };
type NavSection = { title: string; items: NavItem[] };

const sections: NavSection[] = [
  {
    title: 'Visão Geral',
    items: [
      { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
      { label: 'Estatísticas', href: '/dashboard/analytics', icon: BarChart3 },
      { label: 'Favoritos', href: '/dashboard/favorites', icon: Star, badge: '4' },
      { label: 'Histórico', href: '/dashboard/history', icon: History },
    ],
  },
  {
    title: 'Projetos',
    items: [
      { label: 'Projetos', href: '/dashboard/projects', icon: FolderGit2, badge: '12' },
      { label: 'Criar Projeto', href: '/dashboard/projects/new', icon: FolderPlus },
      { label: 'Duplicar Projeto', href: '/dashboard/projects/duplicate', icon: Copy },
      { label: 'Arquivar Projeto', href: '/dashboard/projects/archive', icon: Archive },
    ],
  },
  {
    title: 'Editor',
    items: [
      { label: 'Editor Markdown', href: '/dashboard/editor', icon: FileText },
      { label: 'Preview em Tempo Real', href: '/dashboard/editor/preview', icon: Eye },
      { label: 'Editor WYSIWYG', href: '/dashboard/editor/wysiwyg', icon: MousePointerClick },
      { label: 'Auto Save', href: '/dashboard/editor/autosave', icon: Save },
      { label: 'Versionamento', href: '/dashboard/versions', icon: GitCompare },
    ],
  },
  {
    title: 'Templates',
    items: [
      { label: 'Templates', href: '/dashboard/templates', icon: LayoutTemplate },
      { label: 'Templates Personalizados', href: '/dashboard/templates/custom', icon: LayoutTemplate },
    ],
  },
  {
    title: 'Gerador IA',
    items: [
      { label: 'Gerar README por IA', href: '/dashboard/generate', icon: Sparkles, badge: 'IA' },
      { label: 'Gerar por Prompt', href: '/dashboard/generate/prompt', icon: Wand2 },
      { label: 'Gerar por Perguntas', href: '/dashboard/generate/questions', icon: HelpCircle },
      { label: 'Melhorar README', href: '/dashboard/generate/improve', icon: RefreshCw },
      { label: 'Reescrever README', href: '/dashboard/generate/rewrite', icon: FileText },
      { label: 'Corrigir README', href: '/dashboard/generate/fix', icon: CheckCircle2 },
      { label: 'Completar README', href: '/dashboard/generate/complete', icon: AlignLeft },
      { label: 'Traduzir README', href: '/dashboard/generate/translate', icon: Languages },
      { label: 'Expandir Conteúdo', href: '/dashboard/generate/expand', icon: Expand },
      { label: 'Resumir Conteúdo', href: '/dashboard/generate/summarize', icon: AlignLeft },
      { label: 'Alterar Tom', href: '/dashboard/generate/tone', icon: Type },
    ],
  },
  {
    title: 'Seções IA',
    items: [
      { label: 'Gerar Título', href: '/dashboard/sections/title', icon: Type },
      { label: 'Gerar Descrição', href: '/dashboard/sections/description', icon: FileText },
      { label: 'Gerar Badges', href: '/dashboard/sections/badges', icon: BadgeCheck },
      { label: 'Gerar Tecnologias', href: '/dashboard/sections/technologies', icon: Cpu },
      { label: 'Gerar Instalação', href: '/dashboard/sections/installation', icon: Download },
      { label: 'Gerar Pré-requisitos', href: '/dashboard/sections/prerequisites', icon: Settings2 },
      { label: 'Gerar Configuração', href: '/dashboard/sections/configuration', icon: Settings2 },
      { label: 'Gerar Variáveis de Ambiente', href: '/dashboard/sections/env', icon: Settings2 },
      { label: 'Gerar Guia de Uso', href: '/dashboard/sections/usage', icon: BookOpen },
      { label: 'Gerar Exemplos', href: '/dashboard/sections/examples', icon: BookOpen },
      { label: 'Gerar API Documentation', href: '/dashboard/sections/api-docs', icon: FileCode2 },
      { label: 'Gerar Estrutura de Pastas', href: '/dashboard/sections/structure', icon: FolderGit2 },
      { label: 'Gerar Roadmap', href: '/dashboard/sections/roadmap', icon: Workflow },
      { label: 'Gerar FAQ', href: '/dashboard/sections/faq', icon: HelpCircle },
      { label: 'Gerar Troubleshooting', href: '/dashboard/sections/troubleshooting', icon: ShieldAlert },
      { label: 'Gerar Contribuição', href: '/dashboard/sections/contributing', icon: Users },
      { label: 'Gerar Código de Conduta', href: '/dashboard/sections/code-of-conduct', icon: BookMarked },
      { label: 'Gerar Segurança', href: '/dashboard/sections/security', icon: Shield },
      { label: 'Gerar Licença', href: '/dashboard/sections/license', icon: FileText },
      { label: 'Gerar Changelog', href: '/dashboard/sections/changelog', icon: History },
      { label: 'Gerar Créditos', href: '/dashboard/sections/credits', icon: Users },
      { label: 'Gerar Contato', href: '/dashboard/sections/contact', icon: Send },
    ],
  },
  {
    title: 'Diagramas IA',
    items: [
      { label: 'Gerar Diagramas Mermaid', href: '/dashboard/diagrams/mermaid', icon: Network },
      { label: 'Gerar Fluxogramas', href: '/dashboard/diagrams/flowcharts', icon: Workflow },
      { label: 'Gerar Arquitetura', href: '/dashboard/diagrams/architecture', icon: Building2 },
    ],
  },
  {
    title: 'Importar',
    items: [
      { label: 'Importar GitHub', href: '/dashboard/import/github', icon: Github },
      { label: 'Importar GitLab', href: '/dashboard/import/gitlab', icon: Gitlab },
      { label: 'Importar Bitbucket', href: '/dashboard/import/bitbucket', icon: Box },
      { label: 'Upload de Projeto (.zip)', href: '/dashboard/import/upload', icon: Upload },
    ],
  },
  {
    title: 'Análise',
    items: [
      { label: 'Análise de Código', href: '/dashboard/analysis/code', icon: Code2 },
      { label: 'Detecção de Linguagem', href: '/dashboard/analysis/language', icon: Languages },
      { label: 'Detecção de Framework', href: '/dashboard/analysis/framework', icon: Boxes },
      { label: 'Detecção de Dependências', href: '/dashboard/analysis/dependencies', icon: Package },
      { label: 'Detecção de Estrutura', href: '/dashboard/analysis/structure', icon: Layers },
    ],
  },
  {
    title: 'Biblioteca',
    items: [
      { label: 'Biblioteca de Componentes', href: '/dashboard/library', icon: Boxes },
      { label: 'Inserir Badges', href: '/dashboard/library/badges', icon: BadgeCheck },
      { label: 'Inserir Shields.io', href: '/dashboard/library/shields', icon: BadgeCheck },
      { label: 'Inserir Emojis', href: '/dashboard/library/emojis', icon: Star },
      { label: 'Inserir Ícones', href: '/dashboard/library/icons', icon: Star },
      { label: 'Inserir Tabelas', href: '/dashboard/library/tables', icon: Table },
      { label: 'Inserir Blocos de Código', href: '/dashboard/library/code-blocks', icon: FileCode2 },
      { label: 'Inserir Imagens', href: '/dashboard/library/images', icon: Image },
      { label: 'Inserir GIFs', href: '/dashboard/library/gifs', icon: ImageIcon },
    ],
  },
  {
    title: 'Qualidade',
    items: [
      { label: 'Score de Qualidade', href: '/dashboard/quality/score', icon: Gauge },
      { label: 'Score de Legibilidade', href: '/dashboard/quality/readability', icon: Gauge },
      { label: 'Score de Completude', href: '/dashboard/quality/completeness', icon: Gauge },
      { label: 'Sugestões da IA', href: '/dashboard/quality/suggestions', icon: Lightbulb },
      { label: 'Seções Ausentes', href: '/dashboard/quality/missing', icon: ClipboardList },
      { label: 'Links Quebrados', href: '/dashboard/quality/broken-links', icon: Link2 },
      { label: 'SEO para GitHub', href: '/dashboard/quality/seo', icon: SearchIcon },
      { label: 'Compatibilidade Markdown', href: '/dashboard/quality/compatibility', icon: CheckCircle2 },
    ],
  },
  {
    title: 'Colaboração',
    items: [
      { label: 'Comparar Versões', href: '/dashboard/compare', icon: GitCompare },
      { label: 'Histórico de Alterações', href: '/dashboard/changelog', icon: History },
      { label: 'Compartilhar Projeto', href: '/dashboard/share', icon: Share2 },
      { label: 'Compartilhar por Link', href: '/dashboard/share/link', icon: LinkIcon },
      { label: 'Colaboração em Equipe', href: '/dashboard/team', icon: Users, badge: '5' },
      { label: 'Comentários', href: '/dashboard/comments', icon: MessagesSquare, badge: '3' },
      { label: 'Permissões', href: '/dashboard/permissions', icon: Lock },
      { label: 'Workspaces', href: '/dashboard/workspaces', icon: Building },
    ],
  },
  {
    title: 'Exportar',
    items: [
      { label: 'Exportar Markdown', href: '/dashboard/export/markdown', icon: FileText },
      { label: 'Exportar PDF', href: '/dashboard/export/pdf', icon: FileDown },
      { label: 'Exportar HTML', href: '/dashboard/export/html', icon: FileCode2 },
      { label: 'Exportar DOCX', href: '/dashboard/export/docx', icon: FileDown },
      { label: 'Exportar TXT', href: '/dashboard/export/txt', icon: FileText },
      { label: 'Copiar Markdown', href: '/dashboard/export/copy', icon: Copy },
    ],
  },
  {
    title: 'Publicar',
    items: [
      { label: 'Publicar no GitHub', href: '/dashboard/publish/github', icon: Github },
      { label: 'Commit Automático', href: '/dashboard/publish/commit', icon: GitBranch },
      { label: 'Pull Request Automático', href: '/dashboard/publish/pr', icon: GitPullRequest },
      { label: 'Sincronização Automática', href: '/dashboard/publish/sync', icon: RefreshCw },
      { label: 'Atualização após Commit', href: '/dashboard/publish/auto-update', icon: RefreshCw },
    ],
  },
  {
    title: 'Automação',
    items: [
      { label: 'Automações', href: '/dashboard/automations', icon: Zap },
      { label: 'Webhooks', href: '/dashboard/webhooks', icon: Webhook },
      { label: 'API', href: '/dashboard/api', icon: FileCode2 },
      { label: 'Integrações', href: '/dashboard/integrations', icon: Plug },
      { label: 'Notificações', href: '/dashboard/notifications', icon: Bell },
    ],
  },
  {
    title: 'Conta',
    items: [
      { label: 'Perfil', href: '/dashboard/profile', icon: User },
      { label: 'Equipe', href: '/dashboard/team', icon: Users },
      { label: 'Organização', href: '/dashboard/organization', icon: Building },
      { label: 'API Keys', href: '/dashboard/api-keys', icon: FileCode2 },
      { label: 'Tokens GitHub', href: '/dashboard/tokens-github', icon: Github },
      { label: 'Preferências IA', href: '/dashboard/ai-preferences', icon: Brain },
      { label: 'Idioma', href: '/dashboard/language', icon: Languages },
      { label: 'Tema Claro/Escuro', href: '/dashboard/theme', icon: Eye },
    ],
  },
  {
    title: 'Segurança',
    items: [
      { label: 'Segurança', href: '/dashboard/security', icon: Shield },
      { label: 'Autenticação 2FA', href: '/dashboard/security/2fa', icon: Lock },
      { label: 'Sessões Ativas', href: '/dashboard/security/sessions', icon: Users },
      { label: 'Assinatura', href: '/dashboard/billing', icon: CreditCard },
      { label: 'Cobrança', href: '/dashboard/billing/invoices', icon: CreditCard },
      { label: 'Logs', href: '/dashboard/logs', icon: ScrollText },
      { label: 'Auditoria', href: '/dashboard/audit', icon: ScrollText },
      { label: 'Configurações', href: '/dashboard/settings', icon: Settings },
    ],
  },
];

export default function DashboardSidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const sidebarRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const run = async () => {
      const anime = await getAnime();
      anime({
        targets: '.sidebar-item',
        opacity: [0, 1],
        translateX: [-12, 0],
        duration: 500,
        delay: anime.stagger(20),
        easing: 'easeOutCubic',
      });
    };
    run();
  }, []);

  useEffect(() => {
    const run = async () => {
      const anime = await getAnime();
      anime({
        targets: '.sidebar-active',
        scale: [0.9, 1],
        opacity: [0.5, 1],
        duration: 400,
        easing: 'easeOutCubic',
      });
    };
    run();
  }, [pathname]);

  // Close mobile on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const isActive = (href: string) =>
    href === '/dashboard' ? pathname === '/dashboard' : pathname.startsWith(href);

  return (
    <>
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 h-10 w-10 rounded-xl bg-white border border-slate-200 shadow flex items-center justify-center"
        aria-label="toggle sidebar"
      >
        {mobileOpen ? <ChevronLeft className="h-5 w-5" /> : <ChevronRight className="h-5 w-5" />}
      </button>

      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/30 z-30"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside
        ref={sidebarRef}
        className={`fixed lg:sticky top-0 left-0 h-screen z-40 bg-[#0d253d] text-white/80 flex flex-col transition-all duration-300 ${
          collapsed ? 'w-[72px]' : 'w-[260px]'
        } ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
      >
        <div className="flex items-center justify-between px-4 h-16 border-b border-white/10 shrink-0">
          <Link href="/dashboard" className="flex items-center gap-2.5 overflow-hidden">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-[#533afd] to-[#2e2b8c] flex items-center justify-center shadow-lg shrink-0">
              <FileText className="h-5 w-5 text-white" strokeWidth={2} />
            </div>
            {!collapsed && (
              <span className="text-lg font-semibold tracking-tight text-white whitespace-nowrap">
                Readme<span className="text-[#91bbfd]">Gen</span>
              </span>
            )}
          </Link>
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="hidden lg:flex h-7 w-7 rounded-lg hover:bg-white/10 items-center justify-center transition shrink-0"
            aria-label="collapse sidebar"
          >
            {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-2 py-3 sidebar-scroll">
          {sections.map((section) => (
            <div key={section.title} className="mb-3">
              {!collapsed && (
                <p className="px-3 mb-1 text-[10px] uppercase tracking-wider text-white/30 font-semibold">
                  {section.title}
                </p>
              )}
              <div className="space-y-0.5">
                {section.items.map((item) => {
                  const active = isActive(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`sidebar-item group relative flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all ${
                        active
                          ? 'sidebar-active bg-white/10 text-white font-medium'
                          : 'text-white/60 hover:bg-white/5 hover:text-white'
                      } ${collapsed ? 'justify-center' : ''}`}
                      title={collapsed ? item.label : undefined}
                      style={{ opacity: 0 }}
                    >
                      {active && (
                        <span className="absolute left-0 top-1/2 -translate-y-1/2 h-5 w-0.5 rounded-r bg-[#91bbfd]" />
                      )}
                      <item.icon className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                      {!collapsed && <span className="flex-1 truncate">{item.label}</span>}
                      {!collapsed && item.badge && (
                        <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                          item.badge === 'IA'
                            ? 'bg-[#533afd] text-white'
                            : 'bg-white/10 text-white/70'
                        }`}>
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {!collapsed && (
          <div className="mx-3 mb-3 rounded-xl bg-gradient-to-br from-[#533afd]/30 to-[#2e2b8c]/30 border border-white/10 p-4 shrink-0">
            <div className="flex items-center gap-2 mb-2">
              <Star className="h-4 w-4 text-[#91bbfd]" />
              <p className="text-xs font-semibold text-white">Plano Pro</p>
            </div>
            <p className="text-[11px] text-white/60 mb-3 leading-relaxed">
              READMEs ilimitados, 180+ templates e sync contínuo.
            </p>
            <Link
              href="/pricing"
              className="block w-full text-center bg-white text-[#0d253d] py-2 rounded-lg text-xs font-semibold hover:bg-white/90 transition"
            >
              Fazer upgrade
            </Link>
          </div>
        )}

        <div className="px-3 py-3 border-t border-white/10 shrink-0">
          <Link
            href="/dashboard/profile"
            className={`flex items-center gap-3 hover:bg-white/5 rounded-lg p-2 transition ${collapsed ? 'justify-center' : ''}`}
          >
            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-[#91bbfd] to-[#533afd] flex items-center justify-center text-white text-xs font-semibold shrink-0">
              UC
            </div>
            {!collapsed && (
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-white truncate">Usuario</p>
                <p className="text-[10px] text-white/50 truncate">usuario@usuario.com</p>
              </div>
            )}
          </Link>
          {!collapsed && (
            <Link
              href="/"
              className="mt-2 flex items-center gap-2 px-2 py-1.5 text-xs text-white/50 hover:text-white transition"
            >
              <LogOut className="h-3.5 w-3.5" /> Sair
            </Link>
          )}
        </div>
      </aside>
    </>
  );
}
