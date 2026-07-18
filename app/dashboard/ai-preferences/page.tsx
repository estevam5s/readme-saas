import GenericPage from '@/components/dashboard/GenericPage';

export default function AiPreferencesPage() {
  return <GenericPage title="Preferências da IA" subtitle="Configure o comportamento da IA" items={[
    { name: 'Modelo de IA', desc: 'GPT-4 Turbo · melhor qualidade.', meta: 'Modelo atual', status: 'Ativo' },
    { name: 'Tom padrão', desc: 'Profissional · formal e técnico.', meta: 'Tom atual', status: 'Ativo' },
    { name: 'Idioma padrão', desc: 'Português (Brasil).', meta: 'Idioma atual', status: 'Ativo' },
    { name: 'Tamanho do README', desc: 'Completo · todas as seções recomendadas.', meta: 'Tamanho atual', status: 'Ativo' },
    { name: 'Criatividade', desc: 'Equilibrada · 0.7 temperature.', meta: 'Nível: médio', status: 'Ativo' },
  ]} cta="Salvar" />;
}
