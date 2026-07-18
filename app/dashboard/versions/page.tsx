import GenericPage from '@/components/dashboard/GenericPage';

export default function VersionsPage() {
  return (
    <GenericPage
      title="Versionamento"
      subtitle="Histórico de versões dos seus READMEs"
      items={[
        { name: 'neural-api · v2.4.0', desc: 'Versão atual — 14 seções, 2.4k palavras.', meta: 'há 2 min · atual', status: 'Ativo' },
        { name: 'neural-api · v2.3.0', desc: 'Versão anterior — 12 seções.', meta: 'há 5 dias', status: 'Aprovado' },
        { name: 'neural-api · v2.2.0', desc: 'Adicionada seção de troubleshooting.', meta: 'há 2 semanas', status: 'Aprovado' },
        { name: 'web-ui-kit · v1.2.0', desc: 'Versão atual — 9 seções.', meta: 'há 1h', status: 'Ativo' },
        { name: 'web-ui-kit · v1.1.0', desc: 'Adicionados exemplos de código.', meta: 'há 4 dias', status: 'Aprovado' },
      ]}
      cta="Nova versão"
    />
  );
}
