import GenericPage from '@/components/dashboard/GenericPage';

export default function SharePage() {
  return (
    <GenericPage
      title="Compartilhar Projeto"
      subtitle="Compartilhe seus READMEs com qualquer pessoa"
      items={[
        { name: 'neural-api · link público', desc: 'Link público com permissão de leitura.', meta: 'https://readmegen.ai/p/neural-api', status: 'Ativo' },
        { name: 'web-ui-kit · link de equipe', desc: 'Acesso restrito à equipe.', meta: 'https://readmegen.ai/p/web-ui-kit', status: 'Ativo' },
        { name: 'mobile-sdk · link expirável', desc: 'Expira em 7 dias.', meta: 'https://readmegen.ai/p/mobile-sdk', status: 'Ativo' },
      ]}
      cta="Novo link"
    />
  );
}
