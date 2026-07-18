"use client"

import AiGeneratorPage from '@/components/dashboard/AiGeneratorPage';
import { Wand2 } from 'lucide-react';

export default function GeneratePromptPage() {
  return (
    <AiGeneratorPage
      title="Gerar por Prompt"
      subtitle="Descreva o que você quer e a IA gera o README"
      icon={Wand2}
      inputLabel="Seu prompt"
      inputPlaceholder="Ex: Gere um README para uma API REST de pagamentos em Node.js com Stripe, com seções de instalação, uso, exemplos curl e arquitetura..."
      outputLabel="README gerado"
      outputSample={`# PaymentAPI

![version](https://img.shields.io/badge/v-1.2.0-blue)

API REST para processamento de pagamentos com Stripe.

## Recursos
- Pagamentos via cartão de crédito
- Webhooks de eventos Stripe
- Reembolsos automáticos
- Conciliação de transações

## Instalação
\`\`\`bash
npm install @payment/api
\`\`\`

## Uso
\`\`\`ts
import { Payment } from '@payment/api';
const pay = new Payment({ key: 'sk_...' });
const charge = await pay.charge({ amount: 1000, currency: 'brl' });
\`\`\``}
      ctaLabel="Gerar README"
    />
  );
}