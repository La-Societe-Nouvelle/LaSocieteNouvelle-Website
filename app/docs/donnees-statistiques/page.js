import DocsPageLayout from '../../../components/docs/DocsPageLayout';
import Content from './content.mdx';
import { datasetsNavigation, datasetsNavigationTitle } from './navigation';
import 'katex/dist/katex.min.css'

export const metadata = {
  title: 'Données statistiques - Documentation',
  description: 'Présentation générale des jeux de données statistiques publics du répertoire SINESE : contenu, accès, licence et documentation.',
};

export default function DonneesStatistiquesPage() {
  return (
    <DocsPageLayout
      title="Données statistiques"
      breadcrumb={[
        { href: '/docs', title: 'Documentation' },
        { title: 'Données statistiques' }
      ]}
      navigation={datasetsNavigation}
      navigationTitle={datasetsNavigationTitle}
    >
      <Content />
    </DocsPageLayout>
  );
}
