import GenericPage from '@/components/dashboard/GenericPage';

export default function LogsPage() {
  return <GenericPage title="Logs" subtitle="Logs de atividade da sua conta" items={[
    { name: '2026-01-15 14:32:01', desc: 'README gerado para neural-api.', meta: 'INFO · 200', status: 'Aprovado' },
    { name: '2026-01-15 14:28:15', desc: 'Repositório neural-api sincronizado.', meta: 'INFO · 200', status: 'Aprovado' },
    { name: '2026-01-15 14:15:42', desc: 'Login realizado com sucesso.', meta: 'INFO · 200', status: 'Aprovado' },
    { name: '2026-01-15 14:10:33', desc: 'Tentativa de login falhou (senha inválida).', meta: 'WARN · 401', status: 'Revisão' },
    { name: '2026-01-15 13:45:20', desc: 'API key criada: sk_prod_abc123.', meta: 'INFO · 201', status: 'Aprovado' },
  ]} cta="Exportar logs" />;
}
