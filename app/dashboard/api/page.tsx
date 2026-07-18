import GenericPage from '@/components/dashboard/GenericPage';

const items = [
  { name: 'API Key · Production', desc: 'Chave de API para ambiente de produção.', meta: 'Criada em 12/01/2026', status: 'Ativo' },
  { name: 'Webhook · GitHub', desc: 'Webhook para eventos de push e pull request.', meta: 'https://api.readmegen.ai/hook/gh', status: 'Ativo' },
  { name: 'API Key · Staging', desc: 'Chave de API para ambiente de staging.', meta: 'Criada em 10/01/2026', status: 'Ativo' },
  { name: 'Webhook · GitLab', desc: 'Webhook para eventos de merge request.', meta: 'https://api.readmegen.ai/hook/gl', status: 'Pendente' },
  { name: 'Rate Limits', desc: 'Limite de 1000 requisições por hora no plano Pro.', meta: 'Reset em 45 min', status: 'Ativo' },
];

export default function ApiPage() {
  return <GenericPage title="API & Webhooks" subtitle="Gerencie chaves e webhooks da API" items={items} cta="Nova chave" />;
}
