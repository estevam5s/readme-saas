import GenericPage from '@/components/dashboard/GenericPage';

export default function TemplatesCustomPage() {
  return <GenericPage title="Templates Personalizados" subtitle="Seus templates customizados" items={[
    { name: 'Template · API REST Padrão', desc: 'Template customizado para APIs REST da empresa.', meta: '18 seções · 34 usos', status: 'Ativo' },
    { name: 'Template · Microsserviço', desc: 'Template customizado para microsserviços.', meta: '12 seções · 21 usos', status: 'Ativo' },
    { name: 'Template · SDK Mobile', desc: 'Template customizado para SDKs mobile.', meta: '15 seções · 12 usos', status: 'Ativo' },
  ]} cta="Criar template" />;
}
