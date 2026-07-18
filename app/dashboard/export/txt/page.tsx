import GenericPage from '@/components/dashboard/GenericPage';

export default function ExportTxtPage() {
  return <GenericPage title="Exportar TXT" subtitle="Exporte seu README como texto puro" items={[
    { name: 'neural-api · README.txt', desc: 'Texto puro sem formatação.', meta: '14 seções · plain text', status: 'Ativo' },
    { name: 'web-ui-kit · README.txt', desc: 'Texto puro sem formatação.', meta: '9 seções · plain text', status: 'Ativo' },
  ]} cta="Exportar TXT" />;
}
