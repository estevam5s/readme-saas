import GenericPage from '@/components/dashboard/GenericPage';

export default function PublishPrPage() {
  return <GenericPage title="Pull Request Automático" subtitle="Abra PRs automaticamente com o novo README" items={[
    { name: 'neural-api · auto-PR', desc: 'Abre PR na branch docs/readme-update.', meta: 'A cada geração', status: 'Ativo' },
    { name: 'web-ui-kit · auto-PR', desc: 'Abre PR na branch docs/readme-update.', meta: 'A cada geração', status: 'Ativo' },
  ]} cta="Configurar" />;
}
