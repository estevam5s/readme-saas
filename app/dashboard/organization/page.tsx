import GenericPage from '@/components/dashboard/GenericPage';

export default function OrganizationPage() {
  return <GenericPage title="Organização" subtitle="Gerencie sua organização" items={[
    { name: 'ReadmeGen Inc.', desc: 'Organização principal com 12 projetos.', meta: '12 projetos · 5 membros', status: 'Ativo' },
    { name: 'Plano da organização', desc: 'Plano Team · $99/mês.', meta: 'Renova em 12/02', status: 'Ativo' },
    { name: 'Domínio', desc: 'readmegen.ai verificado.', meta: 'DNS verificado', status: 'Ativo' },
    { name: 'SSO/SAML', desc: 'Não configurado.', meta: 'Disponível no Enterprise', status: 'Pendente' },
  ]} cta="Configurar" />;
}
