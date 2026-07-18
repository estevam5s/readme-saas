import GenericPage from '@/components/dashboard/GenericPage';

export default function ChangelogPage() {
  return (
    <GenericPage
      title="Histórico de Alterações"
      subtitle="Todas as mudanças nos seus READMEs"
      items={[
        { name: 'neural-api · seção Recursos', desc: 'Ana adicionou "Streaming SSE nativo".', meta: 'Ana Reis · 2h atrás', status: 'Aprovado' },
        { name: 'web-ui-kit · seção Instalação', desc: 'Tomás adicionou exemplo pnpm.', meta: 'Tomás Lira · 5h atrás', status: 'Aprovado' },
        { name: 'mobile-sdk · seção API', desc: 'James documentou método initialize().', meta: 'James Park · 1d atrás', status: 'Aprovado' },
        { name: 'infra-terraform · variáveis', desc: 'Marina listou variáveis de ambiente.', meta: 'Marina Costa · 2d atrás', status: 'Aprovado' },
      ]}
      cta="Exportar log"
    />
  );
}
