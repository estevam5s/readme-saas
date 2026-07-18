import GenericPage from '@/components/dashboard/GenericPage';

export default function LibraryShieldsPage() {
  return (
    <GenericPage
      title="Inserir Shields.io"
      subtitle="Badges dinâmicos do Shields.io"
      items={[
        { name: 'npm version', desc: 'Badge dinâmica de versão do npm.', meta: 'Shields.io · dinâmico', status: 'Ativo' },
        { name: 'GitHub stars', desc: 'Estrelas do GitHub em tempo real.', meta: 'Shields.io · dinâmico', status: 'Ativo' },
        { name: 'GitHub issues', desc: 'Issues abertas do GitHub.', meta: 'Shields.io · dinâmico', status: 'Ativo' },
        { name: 'Travis CI', desc: 'Status do build no Travis.', meta: 'Shields.io · dinâmico', status: 'Ativo' },
      ]}
      cta="Inserir shield"
    />
  );
}
