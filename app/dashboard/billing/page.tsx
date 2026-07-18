import GenericPage from '@/components/dashboard/GenericPage';

const items = [
  { name: 'Plano Pro · Mensal', desc: 'Renovação automática em 12/02/2026.', meta: '$29/mês · cartão •••• 4242', status: 'Ativo' },
  { name: 'Fatura · Janeiro 2026', desc: 'Pagamento confirmado em 12/01/2026.', meta: '$29.00 · pago', status: 'Aprovado' },
  { name: 'Fatura · Dezembro 2025', desc: 'Pagamento confirmado em 12/12/2025.', meta: '$29.00 · pago', status: 'Aprovado' },
  { name: 'Fatura · Novembro 2025', desc: 'Pagamento confirmado em 12/11/2025.', meta: '$29.00 · pago', status: 'Aprovado' },
  { name: 'Créditos', desc: 'Créditos promocionais aplicados à conta.', meta: '$12.00 disponíveis', status: 'Ativo' },
];

export default function BillingPage() {
  return <GenericPage title="Faturamento" subtitle="Cobranças, faturas e método de pagamento" items={items} cta="Atualizar cartão" />;
}
