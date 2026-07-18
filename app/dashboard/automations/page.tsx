import GenericPage from '@/components/dashboard/GenericPage';

export default function AutomationsPage() {
  return <GenericPage title="Automações" subtitle="Automatize a geração e publicação de READMEs" items={[
    { name: 'Auto-gerar a cada PR', desc: 'Gera README automaticamente quando um PR é aberto.', meta: 'Trigger: pull request', status: 'Ativo' },
    { name: 'Auto-publicar a cada release', desc: 'Publica README quando uma nova release é criada.', meta: 'Trigger: git tag', status: 'Ativo' },
    { name: 'Auto-traduzir', desc: 'Traduz README para inglês automaticamente.', meta: 'Trigger: push to main', status: 'Ativo' },
    { name: 'Auto-atualizar badges', desc: 'Atualiza badges de versão e build.', meta: 'Trigger: a cada commit', status: 'Pendente' },
  ]} cta="Nova automação" />;
}
