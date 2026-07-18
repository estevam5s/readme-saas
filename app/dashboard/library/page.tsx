import GenericPage from '@/components/dashboard/GenericPage';

export default function LibraryPage() {
  return (
    <GenericPage
      title="Biblioteca de Componentes"
      subtitle="Componentes reutilizáveis para seus READMEs"
      items={[
        { name: 'Badge · Version', desc: 'Badge de versão do Shields.io.', meta: '123 usos', status: 'Ativo' },
        { name: 'Badge · License', desc: 'Badge de licença MIT.', meta: '89 usos', status: 'Ativo' },
        { name: 'Badge · Build Status', desc: 'Badge de status do CI.', meta: '67 usos', status: 'Ativo' },
        { name: 'Tabela · Variáveis', desc: 'Tabela de variáveis de ambiente.', meta: '45 usos', status: 'Ativo' },
        { name: 'Bloco de código · Bash', desc: 'Bloco de código bash formatado.', meta: '156 usos', status: 'Ativo' },
        { name: 'Diagrama · Arquitetura', desc: 'Template de diagrama Mermaid.', meta: '34 usos', status: 'Ativo' },
      ]}
      cta="Novo componente"
    />
  );
}
