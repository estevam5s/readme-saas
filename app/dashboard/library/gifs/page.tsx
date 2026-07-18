import GenericPage from '@/components/dashboard/GenericPage';

export default function LibraryGifsPage() {
  return (
    <GenericPage
      title="Inserir GIFs"
      subtitle="Insira GIFs animados no seu README"
      items={[
        { name: 'Demo · Animação', desc: '![Demo](./assets/demo.gif)', meta: 'GIF · 480x320', status: 'Ativo' },
        { name: 'Tutorial · Passo a passo', desc: '![Tutorial](./assets/tutorial.gif)', meta: 'GIF · 800x600', status: 'Ativo' },
      ]}
      cta="Inserir GIF"
    />
  );
}
