import GenericPage from '@/components/dashboard/GenericPage';

export default function SecuritySessionsPage() {
  return <GenericPage title="Sessões Ativas" subtitle="Gerencie dispositivos conectados à sua conta" items={[
    { name: 'Chrome · macOS · São Paulo', desc: 'Sessão atual · este dispositivo.', meta: 'Atual · agora', status: 'Ativo' },
    { name: 'Safari · iPhone · São Paulo', desc: 'Sessão mobile ativa.', meta: 'há 2h', status: 'Ativo' },
    { name: 'Firefox · Linux · Berlin', desc: 'Sessão suspeita — localização incomum.', meta: 'há 3 dias', status: 'Revisão' },
  ]} cta="Encerrar outras" />;
}
