import GenericPage from '@/components/dashboard/GenericPage';

export default function WebhooksPage() {
  return <GenericPage title="Webhooks" subtitle="Configure webhooks para eventos do ReadmeGen" items={[
    { name: 'Webhook · README gerado', desc: 'Notifica sua URL quando um README é gerado.', meta: 'https://api.sua-app.com/hook', status: 'Ativo' },
    { name: 'Webhook · README publicado', desc: 'Notifica quando um README é publicado no GitHub.', meta: 'https://api.sua-app.com/published', status: 'Ativo' },
    { name: 'Webhook · Erro', desc: 'Notifica quando uma geração falha.', meta: 'https://api.sua-app.com/error', status: 'Pendente' },
  ]} cta="Novo webhook" />;
}
