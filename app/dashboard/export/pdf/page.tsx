import GenericPage from '@/components/dashboard/GenericPage';

export default function ExportPdfPage() {
  return <GenericPage title="Exportar PDF" subtitle="Exporte seu README como PDF" items={[
    { name: 'neural-api · README.pdf', desc: 'PDF formatado com styling profissional.', meta: '14 seções · A4', status: 'Ativo' },
    { name: 'web-ui-kit · README.pdf', desc: 'PDF formatado com styling profissional.', meta: '9 seções · A4', status: 'Ativo' },
  ]} cta="Exportar PDF" />;
}
