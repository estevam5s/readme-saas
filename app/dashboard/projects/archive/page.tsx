import GenericPage from '@/components/dashboard/GenericPage';

export default function ArchiveProjectPage() {
  return <GenericPage title="Arquivar Projeto" subtitle="Arquive projetos que não estão mais ativos" items={[
    { name: 'old-legacy-api', desc: 'API legada descontinuada.', meta: 'Arquivado há 3 meses', status: 'Revisão' },
    { name: 'experimental-ml', desc: 'Projeto experimental de ML.', meta: 'Arquivado há 1 mês', status: 'Revisão' },
  ]} cta="Arquivar" />;
}
