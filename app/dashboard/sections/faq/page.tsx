"use client"

import SectionGeneratorPage from '@/components/dashboard/SectionGeneratorPage';
import { HelpCircle } from 'lucide-react';

export default function FaqPage() {
  return (
    <SectionGeneratorPage
      title="Gerar FAQ"
      subtitle="A IA gera perguntas frequentes baseadas no projeto"
      icon={HelpCircle}
      sample={`## FAQ

### Como obtenho uma API key?
Acesse o dashboard em neural.ai/keys e clique em "Criar chave".

### Qual o limite de requisições?
O plano Pro inclui 1000 req/hora. Enterprise é ilimitado.

### Vocês suportam streaming?
Sim, via SSE. Veja a seção [Guia de Uso](#guia-de-uso).

### Posso usar em produção?
Sim. A NeuralAPI tem SLA de 99.9% e SOC 2 Type II.`}
    />
  );
}