import DocsPageLayout from '../../../../components/docs/DocsPageLayout';
import Content from './content.mdx';
import { datasetsBreadcrumbRoot, datasetsNavigation, datasetsNavigationTitle } from '../navigation';

export const metadata = {
  title: 'Sources des objectifs - Documentation',
  description: "Objectifs nationaux et préconisations retenus pour les séries objectifs à l'horizon 2030, par indicateur.",
};

export default function SourcesObjectifsPage() {
  return (
    <DocsPageLayout
      title="Sources des objectifs"
      breadcrumb={[...datasetsBreadcrumbRoot, { title: 'Sources des objectifs' }]}
      navigation={datasetsNavigation}
      navigationTitle={datasetsNavigationTitle}
    >
      <Content />
    </DocsPageLayout>
  );
}
