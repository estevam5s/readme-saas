import GenericPage from '@/components/dashboard/GenericPage';

export default function PermissionsPage() {
  return (
    <GenericPage
      title="Controle de Permissões"
      subtitle="Gerencie quem pode acessar e editar seus projetos"
      items={[
        { name: 'Ana Reis · Admin', desc: 'Acesso total a todos os projetos e configurações.', meta: 'Admin · 12 projetos', status: 'Ativo' },
        { name: 'Tomás Lira · Editor', desc: 'Pode gerar e editar READMEs.', meta: 'Editor · 8 projetos', status: 'Ativo' },
        { name: 'James Park · Viewer', desc: 'Acesso somente leitura.', meta: 'Viewer · 5 projetos', status: 'Ativo' },
        { name: 'Marina Costa · Editor', desc: 'Pode gerar e editar READMEs.', meta: 'Editor · 10 projetos', status: 'Ativo' },
      ]}
      cta="Nova permissão"
    />
  );
}
