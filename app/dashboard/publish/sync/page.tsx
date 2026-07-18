import GenericPage from '@/components/dashboard/GenericPage';

export default function PublishSyncPage() {
  return <GenericPage title="Sincronização Automática" subtitle="Mantenha seu README sempre sincronizado com o código" items={[
    { name: 'neural-api · sync', desc: 'Reavalia README a cada PR.', meta: 'A cada pull request', status: 'Ativo' },
    { name: 'web-ui-kit · sync', desc: 'Reavalia README a cada PR.', meta: 'A cada pull request', status: 'Ativo' },
  ]} cta="Configurar" />;
}
