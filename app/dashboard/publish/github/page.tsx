import GenericPage from '@/components/dashboard/GenericPage';

export default function PublishGithubPage() {
  return <GenericPage title="Publicar no GitHub" subtitle="Publique seu README direto no repositório" items={[
    { name: 'neural-api · main', desc: 'Publicar README.md na branch main.', meta: 'github.com/usuario/neural-api', status: 'Ativo' },
    { name: 'web-ui-kit · main', desc: 'Publicar README.md na branch main.', meta: 'github.com/usuario/web-ui-kit', status: 'Ativo' },
    { name: 'mobile-sdk · main', desc: 'Publicar README.md na branch main.', meta: 'github.com/usuario/mobile-sdk', status: 'Ativo' },
  ]} cta="Publicar" />;
}
