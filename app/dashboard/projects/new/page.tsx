import GenericPage from '@/components/dashboard/GenericPage';

export default function NewProjectPage() {
  return <GenericPage title="Criar Projeto" subtitle="Crie um novo projeto para gerar READMEs" items={[
    { name: 'Projeto vazio', desc: 'Comece do zero com um projeto novo.', meta: 'Vazio', status: 'Ativo' },
    { name: 'Importar do GitHub', desc: 'Importe um repositório do GitHub.', meta: 'GitHub', status: 'Ativo' },
    { name: 'Importar do GitLab', desc: 'Importe um repositório do GitLab.', meta: 'GitLab', status: 'Ativo' },
    { name: 'Upload de .zip', desc: 'Envie um arquivo .zip do projeto.', meta: 'Upload', status: 'Ativo' },
    { name: 'Usar template', desc: 'Comece a partir de um template existente.', meta: '180+ templates', status: 'Ativo' },
  ]} cta="Criar" />;
}
