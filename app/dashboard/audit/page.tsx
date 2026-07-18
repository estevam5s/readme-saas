import GenericPage from '@/components/dashboard/GenericPage';

export default function AuditPage() {
  return <GenericPage title="Auditoria" subtitle="Trilha de auditoria para compliance" items={[
    { name: 'USER_LOGIN', desc: 'Usuario fez login de São Paulo, BR.', meta: 'IP: 187.45.*.* · Chrome', status: 'Aprovado' },
    { name: 'API_KEY_CREATED', desc: 'Nova API key criada: sk_prod_abc123.', meta: 'Usuario · 12/01', status: 'Aprovado' },
    { name: 'PROJECT_SHARED', desc: 'neural-api compartilhado via link público.', meta: 'Usuario · 12/01', status: 'Aprovado' },
    { name: 'PERMISSION_CHANGED', desc: 'Permissão de James Park alterada para Viewer.', meta: 'Ana Reis · 11/01', status: 'Aprovado' },
    { name: 'DATA_EXPORT', desc: 'Exportação de README para PDF.', meta: 'Usuario · 10/01', status: 'Aprovado' },
  ]} cta="Exportar relatório" />;
}
