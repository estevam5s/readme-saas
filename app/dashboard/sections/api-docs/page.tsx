"use client"

import SectionGeneratorPage from '@/components/dashboard/SectionGeneratorPage';
import { FileCode2 } from 'lucide-react';

export default function ApiDocsPage() {
  return (
    <SectionGeneratorPage
      title="Gerar API Documentation"
      subtitle="A IA gera a documentação completa da sua API"
      icon={FileCode2}
      sample={`## API Documentation

### POST /v1/complete

Completa um texto dado um prompt.

**Request:**
\`\`\`json
{
  "prompt": "string",
  "model": "gpt-4",
  "max_tokens": 1000,
  "temperature": 0.7
}
\`\`\`

**Response:**
\`\`\`json
{
  "id": "resp_abc123",
  "text": "string",
  "usage": { "tokens": 42 }
}
\`\`\`

**Exemplo curl:**
\`\`\`bash
curl -X POST https://api.neural.ai/v1/complete \\
  -H "Authorization: Bearer sk_..." \\
  -d '{"prompt":"Olá"}'
\`\`\``}
    />
  );
}