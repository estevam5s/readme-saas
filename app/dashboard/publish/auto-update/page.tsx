import GenericPage from '@/components/dashboard/GenericPage';

export default function PublishAutoUpdatePage() {
  return <GenericPage title="Atualização após Commit" subtitle="Atualize o README automaticamente após commits" items={[
    { name: 'neural-api · auto-update', desc: 'Atualiza README quando package.json muda.', meta: 'Trigger: package.json', status: 'Ativo' },
    { name: 'web-ui-kit · auto-update', desc: 'Atualiza README quando nova versão é criada.', meta: 'Trigger: git tag', status: 'Ativo' },
  ]} cta="Configurar" />;
}
