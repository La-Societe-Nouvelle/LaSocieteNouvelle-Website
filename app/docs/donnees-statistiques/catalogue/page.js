import DocsPageLayout from '../../../../components/docs/DocsPageLayout';
import Content from './content.mdx';
import { datasetsBreadcrumbRoot, datasetsNavigation, datasetsNavigationTitle } from '../navigation';

export const metadata = {
  title: 'Catalogue des jeux de données - Documentation',
  description: 'Liste des jeux de données statistiques publics du répertoire SINESE, avec leur identifiant, leur description et leur statut de diffusion.',
};

export default function CataloguePage() {
  return (
    <DocsPageLayout
      title="Catalogue des jeux de données"
      breadcrumb={[...datasetsBreadcrumbRoot, { title: 'Catalogue' }]}
      navigation={datasetsNavigation}
      navigationTitle={datasetsNavigationTitle}
    >
      <Content />
    </DocsPageLayout>
  );
}
