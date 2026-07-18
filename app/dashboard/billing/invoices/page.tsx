import GenericPage from '@/components/dashboard/GenericPage';

export default function BillingInvoicesPage() {
  return <GenericPage title="Cobrança" subtitle="Faturas e histórico de pagamentos" items={[
    { name: 'Fatura · Janeiro 2026', desc: 'Plano Pro · $29.00.', meta: 'Pago · 12/01/2026', status: 'Aprovado' },
    { name: 'Fatura · Dezembro 2025', desc: 'Plano Pro · $29.00.', meta: 'Pago · 12/12/2025', status: 'Aprovado' },
    { name: 'Fatura · Novembro 2025', desc: 'Plano Pro · $29.00.', meta: 'Pago · 12/11/2025', status: 'Aprovado' },
    { name: 'Fatura · Outubro 2025', desc: 'Plano Pro · $29.00.', meta: 'Pago · 12/10/2025', status: 'Aprovado' },
  ]} cta="Baixar fatura" />;
}
