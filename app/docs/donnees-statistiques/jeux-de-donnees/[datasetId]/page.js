import DocsPageLayout from '../../../../../components/docs/DocsPageLayout';
import { notFound, permanentRedirect } from 'next/navigation';
import {
  BASE_PATH,
  datasetGroups,
  datasetsBreadcrumbRoot,
  datasetsNavigation,
  datasetsNavigationTitle,
  findGroupOfDataset,
} from '../../navigation';

// Une fiche descriptive par groupe de jeux de données : `<groupId>.mdx`
export async function generateStaticParams() {
  return Object.keys(datasetGroups).map((datasetId) => ({
    datasetId,
  }));
}

export async function generateMetadata({ params }) {
  const { datasetId } = await params;
  const group = datasetGroups[datasetId];

  if (!group) {
    return {
      title: 'Jeu de données introuvable',
    };
  }

  return {
    title: `${group.title} - Documentation`,
    description: group.description,
  };
}

export default async function DatasetGroupPage({ params }) {
  const { datasetId } = await params;
  const group = datasetGroups[datasetId];

  if (!group) {
    // Identifiant d'un jeu de données (ex. macro_fpt_trd) : redirection vers la fiche de son groupe
    const groupId = findGroupOfDataset(datasetId);
    if (groupId) {
      permanentRedirect(`${BASE_PATH}/jeux-de-donnees/${groupId}`);
    }
    notFound();
  }

  const Content = (await import(`./${datasetId}.mdx`)).default;

  return (
    <DocsPageLayout
      title={group.title}
      breadcrumb={[
        ...datasetsBreadcrumbRoot,
        { href: `${BASE_PATH}/catalogue`, title: 'Catalogue' },
        { title: group.title },
      ]}
      navigation={datasetsNavigation}
      navigationTitle={datasetsNavigationTitle}
    >
      <Content />
    </DocsPageLayout>
  );
}
