import GenericPage from '@/components/dashboard/GenericPage';

export default function LibraryImagesPage() {
  return (
    <GenericPage
      title="Inserir Imagens"
      subtitle="Insira imagens no seu README"
      items={[
        { name: 'Logo do projeto', desc: '![Logo](./assets/logo.png)', meta: 'PNG · 512x512', status: 'Ativo' },
        { name: 'Screenshot', desc: '![Screenshot](./assets/screenshot.png)', meta: 'PNG · 1920x1080', status: 'Ativo' },
        { name: 'Banner', desc: '![Banner](./assets/banner.png)', meta: 'PNG · 1200x400', status: 'Ativo' },
      ]}
      cta="Inserir imagem"
    />
  );
}
