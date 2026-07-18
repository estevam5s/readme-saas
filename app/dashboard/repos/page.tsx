import GenericPage from '@/components/dashboard/GenericPage';

const items = [
  { name: 'usuario/neural-api', desc: 'Repositório principal · branch main · 847 arquivos.', meta: 'GitHub · há 2 min', status: 'Ativo' },
  { name: 'usuario/web-ui-kit', desc: 'Biblioteca de componentes · branch main · 412 arquivos.', meta: 'GitHub · há 1h', status: 'Ativo' },
  { name: 'team/microservice-orders', desc: 'Microsserviço de pedidos · branch develop · 234 arquivos.', meta: 'GitLab · há 30min', status: 'Ativo' },
  { name: 'usuario/mobile-sdk', desc: 'SDK mobile · branch main · 567 arquivos.', meta: 'GitHub · há 3h', status: 'Ativo' },
  { name: 'team/infra-terraform', desc: 'Infraestrutura · branch main · 89 arquivos.', meta: 'Bitbucket · há 5h', status: 'Ativo' },
  { name: 'usuario/data-pipeline', desc: 'Pipeline ETL · branch main · 156 arquivos.', meta: 'GitHub · há 1d', status: 'Ativo' },
];

export default function ReposPage() {
  return <GenericPage title="Repositórios" subtitle="6 repositórios conectados · todos sincronizados" items={items} cta="Conectar" />;
}
