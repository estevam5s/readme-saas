import GenericPage from '@/components/dashboard/GenericPage';

export default function ExportMarkdownPage() {
  return <GenericPage title="Exportar Markdown" subtitle="Exporte seu README como arquivo .md" items={[
    { name: 'neural-api · README.md', desc: 'Exportar README atual em markdown.', meta: '14 seções · 2.4k palavras', status: 'Ativo' },
    { name: 'web-ui-kit · README.md', desc: 'Exportar README atual em markdown.', meta: '9 seções · 1.8k palavras', status: 'Ativo' },
  ]} cta="Exportar .md" />;
}
