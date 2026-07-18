import GenericPage from '@/components/dashboard/GenericPage';

export default function ExportCopyPage() {
  return <GenericPage title="Copiar Markdown" subtitle="Copie o markdown do seu README" items={[
    { name: 'neural-api · copiar', desc: 'Copiar markdown completo para a área de transferência.', meta: '14 seções · 2.4k palavras', status: 'Ativo' },
    { name: 'web-ui-kit · copiar', desc: 'Copiar markdown completo para a área de transferência.', meta: '9 seções · 1.8k palavras', status: 'Ativo' },
  ]} cta="Copiar" />;
}
