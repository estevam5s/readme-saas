"use client"

import SectionGeneratorPage from '@/components/dashboard/SectionGeneratorPage';
import { Shield } from 'lucide-react';

export default function SecurityPage() {
  return (
    <SectionGeneratorPage
      title="Gerar Segurança"
      subtitle="A IA gera a política de segurança do projeto"
      icon={Shield}
      sample={`## Segurança

Levamos segurança a sério. Se você encontrou uma vulnerabilidade:

1. NÃO abra uma issue pública
2. Email para security@neural.ai
3. Inclua passos para reproduzir
4. Aguarde resposta em até 48h

### Práticas
- Criptografia em repouso (AES-256)
- TLS 1.3 em trânsito
- SOC 2 Type II
- Pentests trimestrais`}
    />
  );
}