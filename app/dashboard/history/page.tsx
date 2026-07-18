import GenericPage from '@/components/dashboard/GenericPage';

const items = [
  { name: 'neural-api · v2.4.0', desc: 'README gerado para a versão 2.4.0 com 14 seções.', meta: '2 min atrás · 14 seções', status: 'Aprovado' },
  { name: 'web-ui-kit · v1.2.0', desc: 'Documentação da biblioteca de componentes.', meta: '1h atrás · 9 seções', status: 'Aprovado' },
  { name: 'microservice-orders', desc: 'Geração em andamento para microsserviço.', meta: 'agora · 7 seções', status: 'Pendente' },
  { name: 'mobile-sdk · v3.0.1', desc: 'SDK mobile com exemplos nativos iOS/Android.', meta: '3h atrás · 11 seções', status: 'Aprovado' },
  { name: 'infra-terraform', desc: 'Docs de infraestrutura como código.', meta: '5h atrás · 6 seções', status: 'Revisão' },
  { name: 'data-pipeline · v2.1', desc: 'Pipeline ETL com Apache Airflow.', meta: '1d atrás · 8 seções', status: 'Aprovado' },
  { name: 'auth-service · v1.0', desc: 'Serviço de autenticação OAuth2.', meta: '2d atrás · 5 seções', status: 'Aprovado' },
  { name: 'design-system · v4.2', desc: 'Design system multiplataforma.', meta: '3d atrás · 12 seções', status: 'Aprovado' },
];

export default function HistoryPage() {
  return <GenericPage title="Histórico" subtitle="Todas as gerações de README da sua conta" items={items} cta="Gerar novo" />;
}
