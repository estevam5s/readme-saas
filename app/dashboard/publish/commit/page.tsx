import GenericPage from '@/components/dashboard/GenericPage';

export default function PublishCommitPage() {
  return <GenericPage title="Commit Automático" subtitle="Configure commits automáticos ao gerar README" items={[
    { name: 'neural-api · auto-commit', desc: 'Commit automático na geração de README.', meta: 'A cada geração · main', status: 'Ativo' },
    { name: 'web-ui-kit · auto-commit', desc: 'Commit automático na geração de README.', meta: 'A cada geração · main', status: 'Ativo' },
  ]} cta="Configurar" />;
}
