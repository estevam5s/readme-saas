import GenericPage from '@/components/dashboard/GenericPage';

const items = [
  { name: 'Ana Reis', desc: 'Tech Lead · Acesso a todos os projetos e configurações.', meta: 'Admin · 5 projetos', status: 'Ativo' },
  { name: 'Tomás Lira', desc: 'Staff Engineer · Geração e revisão de READMEs.', meta: 'Editor · 4 projetos', status: 'Ativo' },
  { name: 'James Park', desc: 'Maintainer · Acesso a projetos open source.', meta: 'Editor · 3 projetos', status: 'Ativo' },
  { name: 'Marina Costa', desc: 'VP Engineering · Acesso de leitura e analytics.', meta: 'Viewer · 12 projetos', status: 'Ativo' },
  { name: 'Sophie Laurent', desc: 'Independent Developer · Geração de READMEs.', meta: 'Editor · 2 projetos', status: 'Ativo' },
  { name: 'Rafael Mendes', desc: 'CTO · Acesso completo incluindo faturamento.', meta: 'Admin · 12 projetos', status: 'Pendente' },
];

export default function TeamPage() {
  return <GenericPage title="Equipe" subtitle="5 membros ativos · 1 convite pendente" items={items} cta="Convidar" />;
}
