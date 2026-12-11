import DocsPageLayout from '../../../../components/docs/DocsPageLayout';
import Content from './content.mdx';
import { defaultDataNavigation, defaultDataNavigationTitle } from '../navigation';

export const metadata = {
  title: 'Méthodes par indicateur - Données par défaut - Documentation',
  description: "Méthode d'estimation des données par défaut des unités légales, pour chacun des douze indicateurs de l'Empreinte Sociétale.",
};

export default function MethodologieDonneesParDefautPage() {
  return (
    <DocsPageLayout
      title="Méthodes par indicateur"
      breadcrumb={[
        { href: '/docs', title: 'Documentation' },
        { href: '/docs/donnees-par-defaut', title: 'Données par défaut' },
        { title: 'Méthodes par indicateur' }
      ]}
      navigation={defaultDataNavigation}
      navigationTitle={defaultDataNavigationTitle}
    >
      <Content />
    </DocsPageLayout>
  );
}
