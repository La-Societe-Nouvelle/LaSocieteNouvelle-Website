import DocsPageLayout from '../../../../components/docs/DocsPageLayout';
import Content from './content.mdx';
import { datasetsBreadcrumbRoot, datasetsNavigation, datasetsNavigationTitle } from '../navigation';

export const metadata = {
  title: "Sources des comptes d'impacts directs - Documentation",
  description: "Sources statistiques mobilisées pour l'établissement des comptes d'impacts directs, par indicateur de l'Empreinte Sociétale.",
};

export default function SourcesImpactsDirectsPage() {
  return (
    <DocsPageLayout
      title="Sources des comptes d'impacts directs"
      breadcrumb={[...datasetsBreadcrumbRoot, { title: "Sources des comptes d'impacts directs" }]}
      navigation={datasetsNavigation}
      navigationTitle={datasetsNavigationTitle}
    >
      <Content />
    </DocsPageLayout>
  );
}
