import GenericPage from '@/components/dashboard/GenericPage';

export default function FavoritesPage() {
  return (
    <GenericPage
      title="Favoritos"
      subtitle="4 projetos marcados como favorito"
      items={[
        { name: 'neural-api', desc: 'Plataforma de inferência em tempo real para LLMs.', meta: '2 min atrás · 14 seções', status: 'Ativo' },
        { name: 'web-ui-kit', desc: 'Biblioteca de componentes React acessíveis.', meta: '1h atrás · 9 seções', status: 'Ativo' },
        { name: 'mobile-sdk', desc: 'SDK iOS/Android para integração nativa.', meta: '3h atrás · 11 seções', status: 'Ativo' },
        { name: 'design-system', desc: 'Design system multiplataforma.', meta: '3d atrás · 12 seções', status: 'Ativo' },
      ]}
      cta="Ver todos"
    />
  );
}
