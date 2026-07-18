import GenericPage from '@/components/dashboard/GenericPage';

const items = [
  { name: 'Pro · Complete', desc: 'Template completo com badges, diagramas e exemplos de código.', meta: '14 seções · 2.4k usos', status: 'Ativo' },
  { name: 'OSS · Open Source', desc: 'Template para projetos open source com contributing e license.', meta: '12 seções · 1.8k usos', status: 'Ativo' },
  { name: 'Minimal', desc: 'README enxuto para projetos pequenos e bibliotecas simples.', meta: '6 seções · 980 usos', status: 'Ativo' },
  { name: 'API Reference', desc: 'Focado em documentação de APIs REST e GraphQL.', meta: '18 seções · 1.2k usos', status: 'Ativo' },
  { name: 'SDK Mobile', desc: 'Para SDKs iOS, Android e Flutter com exemplos nativos.', meta: '11 seções · 740 usos', status: 'Ativo' },
  { name: 'Microservice', desc: 'Template para microsserviços com contratos e dependências.', meta: '9 seções · 610 usos', status: 'Ativo' },
  { name: 'Monorepo', desc: 'Para monorepos Turborepo, Nx e pnpm workspaces.', meta: '15 seções · 520 usos', status: 'Ativo' },
  { name: 'Infra · Terraform', desc: 'Documentação de infraestrutura como código.', meta: '8 seções · 410 usos', status: 'Ativo' },
  { name: 'CLI', desc: 'Para CLIs com instalação, comandos e exemplos.', meta: '7 seções · 380 usos', status: 'Ativo' },
];

export default function TemplatesPage() {
  return <GenericPage title="Templates" subtitle="180+ templates premium para cada tipo de projeto" items={items} cta="Criar template" />;
}
