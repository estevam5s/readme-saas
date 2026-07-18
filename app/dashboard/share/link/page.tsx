import GenericPage from '@/components/dashboard/GenericPage';

export default function ShareLinkPage() {
  return (
    <GenericPage
      title="Compartilhar por Link"
      subtitle="Gere links compartilháveis para seus READMEs"
      items={[
        { name: 'Link público · neural-api', desc: 'Qualquer pessoa com o link pode visualizar.', meta: 'Expira em nunca', status: 'Ativo' },
        { name: 'Link temporário · web-ui-kit', desc: 'Link expira em 7 dias.', meta: 'Expira em 7 dias', status: 'Ativo' },
        { name: 'Link protegido · mobile-sdk', desc: 'Requer senha para acessar.', meta: 'Protegido por senha', status: 'Ativo' },
      ]}
      cta="Gerar link"
    />
  );
}
