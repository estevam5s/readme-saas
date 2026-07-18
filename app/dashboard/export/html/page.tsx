import GenericPage from '@/components/dashboard/GenericPage';

export default function ExportHtmlPage() {
  return <GenericPage title="Exportar HTML" subtitle="Exporte seu README como HTML" items={[
    { name: 'neural-api · README.html', desc: 'HTML standalone com CSS inline.', meta: '14 seções · responsivo', status: 'Ativo' },
    { name: 'web-ui-kit · README.html', desc: 'HTML standalone com CSS inline.', meta: '9 seções · responsivo', status: 'Ativo' },
  ]} cta="Exportar HTML" />;
}
