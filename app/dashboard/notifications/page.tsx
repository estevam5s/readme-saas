import GenericPage from '@/components/dashboard/GenericPage';

export default function NotificationsPage() {
  return <GenericPage title="Notificações" subtitle="Gerencie suas notificações" items={[
    { name: 'README gerado', desc: 'neural-api · README v2.4.0 foi gerado com sucesso.', meta: 'há 2 min', status: 'Ativo' },
    { name: 'Comentário recebido', desc: 'James Park comentou no README do mobile-sdk.', meta: 'há 1h', status: 'Ativo' },
    { name: 'Revisão solicitada', desc: 'Tomás pediu revisão do web-ui-kit.', meta: 'há 5h', status: 'Ativo' },
    { name: 'Plano renovado', desc: 'Plano Pro renovado com sucesso.', meta: 'há 1d', status: 'Aprovado' },
  ]} cta="Marcar como lido" />;
}
