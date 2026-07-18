import GenericPage from '@/components/dashboard/GenericPage';

const items = [
  { name: 'neural-api · GitHub Actions', desc: 'Pipeline de geração automática a cada PR.', meta: 'há 2 min · sucesso', status: 'Ativo' },
  { name: 'web-ui-kit · GitLab CI', desc: 'Geração no merge request de develop.', meta: 'há 1h · sucesso', status: 'Ativo' },
  { name: 'microservice-orders · CircleCI', desc: 'Geração no deploy de staging.', meta: 'há 30min · rodando', status: 'Pendente' },
  { name: 'mobile-sdk · GitHub Actions', desc: 'Geração no release de versão.', meta: 'há 3h · sucesso', status: 'Ativo' },
  { name: 'infra-terraform · GitLab CI', desc: 'Geração no merge para main.', meta: 'há 5h · falhou', status: 'Revisão' },
];

export default function CicdPage() {
  return <GenericPage title="CI/CD" subtitle="Pipelines de geração automática" items={items} cta="Configurar pipeline" />;
}
