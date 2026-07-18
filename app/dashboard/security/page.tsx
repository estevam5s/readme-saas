import GenericPage from '@/components/dashboard/GenericPage';

const items = [
  { name: 'Autenticação 2FA', desc: 'Autenticação em dois fatores via app autenticador.', meta: 'Ativado em 10/01/2026', status: 'Ativo' },
  { name: 'Sessões ativas', desc: '3 sessões ativas em dispositivos diferentes.', meta: 'Chrome · macOS · São Paulo', status: 'Ativo' },
  { name: 'Audit log', desc: 'Registro de todas as ações sensíveis da conta.', meta: 'Últimos 90 dias', status: 'Ativo' },
  { name: 'Chaves de API', desc: '2 chaves de API ativas com rotação automática.', meta: 'Rotação a cada 90 dias', status: 'Ativo' },
  { name: 'IP allowlist', desc: 'Restrição de acesso por endereço IP.', meta: 'Não configurado', status: 'Pendente' },
];

export default function SecurityPage() {
  return <GenericPage title="Segurança" subtitle="Proteção e auditoria da sua conta" items={items} cta="Configurar" />;
}
