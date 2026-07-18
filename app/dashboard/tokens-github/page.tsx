import GenericPage from '@/components/dashboard/GenericPage';

export default function TokensGithubPage() {
  return <GenericPage title="Tokens GitHub" subtitle="Gerencie seus tokens de acesso do GitHub" items={[
    { name: 'GitHub · Personal Access Token', desc: 'Token com acesso a repos e read:user.', meta: 'ghp_**** · válido', status: 'Ativo' },
    { name: 'GitHub App · ReadmeGen', desc: 'GitHub App instalado em 3 repositórios.', meta: '3 repos · ativo', status: 'Ativo' },
  ]} cta="Novo token" />;
}
