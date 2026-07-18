import GenericPage from '@/components/dashboard/GenericPage';

const items = [
  { name: 'neural-api · seção Recursos', desc: 'Ana solicitou revisão da seção de recursos do README.', meta: 'Ana Reis · 2h atrás', status: 'Revisão' },
  { name: 'web-ui-kit · seção Instalação', desc: 'Tomás pediu revisão do guia de instalação.', meta: 'Tomás Lira · 5h atrás', status: 'Revisão' },
  { name: 'mobile-sdk · seção API', desc: 'James solicitou revisão da referência de API.', meta: 'James Park · 1d atrás', status: 'Revisão' },
  { name: 'infra-terraform · diagrama', desc: 'Marina pediu revisão do diagrama de arquitetura.', meta: 'Marina Costa · 2d atrás', status: 'Aprovado' },
  { name: 'auth-service · exemplos', desc: 'Rafael solicitou revisão dos exemplos curl.', meta: 'Rafael Mendes · 3d atrás', status: 'Aprovado' },
];

export default function ReviewsPage() {
  return <GenericPage title="Revisões" subtitle="READMEs aguardando aprovação" items={items} cta="Nova revisão" />;
}
