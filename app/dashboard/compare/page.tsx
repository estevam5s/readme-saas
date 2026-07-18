import GenericPage from '@/components/dashboard/GenericPage';

export default function ComparePage() {
  return (
    <GenericPage
      title="Comparar Versões"
      subtitle="Compare versões diferentes do mesmo README"
      items={[
        { name: 'neural-api: v2.4.0 vs v2.3.0', desc: '2 seções adicionadas, 1 reformulada.', meta: '14 vs 12 seções', status: 'Aprovado' },
        { name: 'web-ui-kit: v1.2.0 vs v1.1.0', desc: 'Exemplos de código adicionados.', meta: '9 vs 7 seções', status: 'Aprovado' },
        { name: 'mobile-sdk: v3.0.1 vs v3.0.0', desc: 'Correção de links quebrados.', meta: '11 vs 11 seções', status: 'Aprovado' },
      ]}
      cta="Nova comparação"
    />
  );
}
