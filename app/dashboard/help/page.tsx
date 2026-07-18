import GenericPage from '@/components/dashboard/GenericPage';

const items = [
  { name: 'Como conectar meu repositório?', desc: 'Guia passo a passo para conectar GitHub, GitLab e Bitbucket.', meta: 'Docs · 3 min de leitura', status: 'Ativo' },
  { name: 'Como funciona a geração por IA?', desc: 'Entenda o pipeline de análise e geração automática.', meta: 'Docs · 5 min de leitura', status: 'Ativo' },
  { name: 'Como criar templates customizados?', desc: 'Aprenda a criar e reutilizar templates próprios.', meta: 'Docs · 4 min de leitura', status: 'Ativo' },
  { name: 'Como configurar CI/CD?', desc: 'Integre a geração de README no seu pipeline.', meta: 'Docs · 6 min de leitura', status: 'Ativo' },
  { name: 'Limites do plano Pro', desc: 'Entenda cotas de READMEs, tokens e repositórios.', meta: 'Docs · 2 min de leitura', status: 'Ativo' },
  { name: 'Falar com suporte', desc: 'Abra um ticket e nossa equipe responde em até 4h.', meta: 'Suporte prioritário', status: 'Ativo' },
];

export default function HelpPage() {
  return <GenericPage title="Ajuda" subtitle="Documentação, guias e suporte" items={items} cta="Abrir ticket" />;
}
