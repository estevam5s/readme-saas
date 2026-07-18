"use client"

import SectionGeneratorPage from '@/components/dashboard/SectionGeneratorPage';
import { ShieldAlert } from 'lucide-react';

export default function TroubleshootingPage() {
  return (
    <SectionGeneratorPage
      title="Gerar Troubleshooting"
      subtitle="A IA gera guia de solução de problemas"
      icon={ShieldAlert}
      sample={`## Troubleshooting

### Erro: NEURAL_KEY inválida
Verifique se a variável de ambiente \`NEURAL_KEY\` está definida corretamente.

### Erro: Rate limit exceeded
Você excedeu o limite de 1000 req/hora. Faça upgrade ou aguarde o reset.

### Erro: Connection timeout
Verifique sua conexão com a internet e firewall. A API usa a porta 443.`}
    />
  );
}