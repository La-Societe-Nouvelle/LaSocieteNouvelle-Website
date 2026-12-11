import DocsPageLayout from '../../../../components/docs/DocsPageLayout';
import Content from './content.mdx';
import { datasetsBreadcrumbRoot, datasetsNavigation, datasetsNavigationTitle } from '../navigation';

export const metadata = {
  title: 'Méthodologie des empreintes - Documentation',
  description: "Modélisation macroéconomique des empreintes des activités économiques à partir du modèle entrées-sorties multirégional FIGARO.",
};

export default function MethodologieDonneesStatistiquesPage() {
  return (
    <DocsPageLayout
      title="Méthodologie des empreintes"
      breadcrumb={[...datasetsBreadcrumbRoot, { title: 'Méthodologie des empreintes' }]}
      navigation={datasetsNavigation}
      navigationTitle={datasetsNavigationTitle}
    >
      <Content />
    </DocsPageLayout>
  );
}
