import DocsPageLayout from '../../../../components/docs/DocsPageLayout';
import Content from './content.mdx';
import { datasetsBreadcrumbRoot, datasetsNavigation, datasetsNavigationTitle } from '../navigation';

export const metadata = {
  title: 'Nomenclatures et codes - Documentation',
  description: "Nomenclatures et codes utilisés dans les jeux de données statistiques SINESE : indicateurs, agrégats, activités, pays et zones, codes de statut.",
};

export default function NomenclaturesPage() {
  return (
    <DocsPageLayout
      title="Nomenclatures et codes"
      breadcrumb={[...datasetsBreadcrumbRoot, { title: 'Nomenclatures et codes' }]}
      navigation={datasetsNavigation}
      navigationTitle={datasetsNavigationTitle}
    >
      <Content />
    </DocsPageLayout>
  );
}
