import GenericPage from '@/components/dashboard/GenericPage';

const items = [
  { name: 'READMEs este mês', desc: '247 de 500 READMEs incluídos no plano Pro.', meta: '49% usado · 253 restantes', status: 'Ativo' },
  { name: 'Tokens IA', desc: '1.2M de 2M tokens incluídos no plano Pro.', meta: '60% usado · 800k restantes', status: 'Ativo' },
  { name: 'Repositórios', desc: '10 de 10 repositórios conectados.', meta: '100% usado', status: 'Ativo' },
  { name: 'Membros da equipe', desc: '5 de 5 membros incluídos no plano Team.', meta: '100% usado', status: 'Ativo' },
  { name: 'Storage', desc: '2.4 GB de 10 GB de armazenamento.', meta: '24% usado', status: 'Ativo' },
];

export default function UsagePage() {
  return <GenericPage title="Uso" subtitle="Consumo da sua cota no plano atual" items={items} cta="Fazer upgrade" />;
}
