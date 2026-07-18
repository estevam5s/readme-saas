import GenericPage from '@/components/dashboard/GenericPage';

export default function ApiKeysPage() {
  return <GenericPage title="API Keys" subtitle="Gerencie suas chaves de API" items={[
    { name: 'Production · sk_prod_abc123', desc: 'Chave de produção com acesso total.', meta: 'Criada em 12/01/2026', status: 'Ativo' },
    { name: 'Staging · sk_stg_def456', desc: 'Chave de staging para testes.', meta: 'Criada em 10/01/2026', status: 'Ativo' },
    { name: 'CI/CD · sk_ci_ghi789', desc: 'Chave para pipelines de CI/CD.', meta: 'Criada em 08/01/2026', status: 'Ativo' },
  ]} cta="Nova chave" />;
}
