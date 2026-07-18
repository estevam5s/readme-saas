import GenericPage from '@/components/dashboard/GenericPage';

export default function WorkspacesPage() {
  return (
    <GenericPage
      title="Workspaces"
      subtitle="Organize projetos em workspaces separados"
      items={[
        { name: 'Workspace · Produção', desc: 'Projetos em produção com sync ativo.', meta: '8 projetos · 4 membros', status: 'Ativo' },
        { name: 'Workspace · Staging', desc: 'Projetos em ambiente de staging.', meta: '3 projetos · 2 membros', status: 'Ativo' },
        { name: 'Workspace · Open Source', desc: 'Projetos open source públicos.', meta: '5 projetos · 6 membros', status: 'Ativo' },
        { name: 'Workspace · Pessoal', desc: 'Projetos pessoais e experimentos.', meta: '4 projetos · 1 membro', status: 'Ativo' },
      ]}
      cta="Novo workspace"
    />
  );
}
