import DocsPageLayout from '../../../components/docs/DocsPageLayout';
import Content from './content.mdx';
import { defaultDataNavigation, defaultDataNavigationTitle } from './navigation';

export const metadata = {
  title: 'Données par défaut - Documentation',
  description: "Présentation des données par défaut de l'Empreinte Sociétale des unités légales : champ, données mobilisées, méthode d'estimation et incertitudes.",
};

export default function DonneesParDefaut() {
  return (
    <DocsPageLayout
      title="Données par défaut"
      breadcrumb={[
        { href: '/docs', title: 'Documentation' },
        { title: 'Données par défaut' }
      ]}
      navigation={defaultDataNavigation}
      navigationTitle={defaultDataNavigationTitle}
    >
      <Content />
    </DocsPageLayout>
  );
}
