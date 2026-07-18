import GenericPage from '@/components/dashboard/GenericPage';

export default function Security2faPage() {
  return <GenericPage title="Autenticação 2FA" subtitle="Proteja sua conta com autenticação em dois fatores" items={[
    { name: 'App autenticador', desc: 'Google Authenticator / Authy configurado.', meta: 'Ativo · há 5 dias', status: 'Ativo' },
    { name: 'Códigos de backup', desc: '8 códigos de backup restantes.', meta: '8 de 10 restantes', status: 'Ativo' },
    { name: 'SMS de verificação', desc: 'Não configurado.', meta: 'Disponível', status: 'Pendente' },
  ]} cta="Reconfigurar" />;
}
