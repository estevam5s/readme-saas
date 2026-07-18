import GenericPage from '@/components/dashboard/GenericPage';

export default function ExportDocxPage() {
  return <GenericPage title="Exportar DOCX" subtitle="Exporte seu README como Word" items={[
    { name: 'neural-api · README.docx', desc: 'Documento Word formatado.', meta: '14 seções · Word 2016+', status: 'Ativo' },
    { name: 'web-ui-kit · README.docx', desc: 'Documento Word formatado.', meta: '9 seções · Word 2016+', status: 'Ativo' },
  ]} cta="Exportar DOCX" />;
}
