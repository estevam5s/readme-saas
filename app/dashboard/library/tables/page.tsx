import GenericPage from '@/components/dashboard/GenericPage';

export default function LibraryTablesPage() {
  return (
    <GenericPage
      title="Inserir Tabelas"
      subtitle="Templates de tabelas para README"
      items={[
        { name: 'Tabela · Variáveis de Ambiente', desc: 'Tabela com colunas: Variável, Descrição, Default.', meta: '3 colunas', status: 'Ativo' },
        { name: 'Tabela · Endpoints', desc: 'Tabela com colunas: Método, Rota, Descrição.', meta: '3 colunas', status: 'Ativo' },
        { name: 'Tabela · Roadmap', desc: 'Tabela com colunas: Versão, Feature, Status.', meta: '3 colunas', status: 'Ativo' },
        { name: 'Tabela · Changelog', desc: 'Tabela com colunas: Versão, Data, Mudanças.', meta: '3 colunas', status: 'Ativo' },
      ]}
      cta="Inserir tabela"
    />
  );
}
