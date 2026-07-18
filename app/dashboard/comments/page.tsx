import GenericPage from '@/components/dashboard/GenericPage';

const items = [
  { name: 'neural-api · Recursos', desc: 'Ana: "Adicionar menção ao streaming SSE."', meta: '2h atrás', status: 'Pendente' },
  { name: 'web-ui-kit · Instalação', desc: 'Tomás: "Exemplo do pnpm está faltando."', meta: '5h atrás', status: 'Pendente' },
  { name: 'mobile-sdk · API', desc: 'James: "Documentar método initialize()."', meta: '1d atrás', status: 'Aprovado' },
  { name: 'infra-terraform · Variáveis', desc: 'Marina: "Listar variáveis de ambiente obrigatórias."', meta: '2d atrás', status: 'Aprovado' },
];

export default function CommentsPage() {
  return <GenericPage title="Comentários" subtitle="3 comentários não lidos" items={items} cta="Marcar como lido" />;
}
