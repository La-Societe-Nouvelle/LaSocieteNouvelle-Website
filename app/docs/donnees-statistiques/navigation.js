/**
 * Architecture de la documentation des données statistiques SINESE.
 *
 * - `datasetGroups` : fiches descriptives, une par groupe de jeux de données
 *   (structure inspirée des fiches de documentation des instituts statistiques).
 *   La clé de chaque groupe est le radical commun des identifiants des jeux de
 *   données qu'il regroupe ; elle sert d'URL à la fiche.
 * - `datasetsNavigation` : navigation latérale commune à toutes les pages de la section.
 */

export const BASE_PATH = '/docs/donnees-statistiques';

export const datasetGroups = {
  macro_fpt: {
    title: 'Empreintes macroéconomiques FIGARO',
    description:
      "Empreintes sociales et environnementales des activités économiques, par pays et par industrie, et comptes d'impacts directs associés.",
    datasets: [
      'macro_fpt', 'macro_fpt_a38', 'macro_fpt_a88', 'macro_fpt_a732',
      'macro_fpt_trd', 'macro_fpt_trd_a38', 'macro_fpt_trd_a88',
      'macro_fpt_tgt', 'macro_fpt_tgt_a38', 'macro_fpt_tgt_a88',
      'macro_satellites_accounts', 'macro_satellites_accounts_trd', 'macro_satellites_accounts_tgt',
    ],
  },
  ese_macro_ref: {
    title: 'Données comparatives – Empreinte Sociétale',
    description:
      "Valeurs de référence de l'Empreinte Sociétale par division économique, pour la France.",
    datasets: [
      'ese_macro_ref_a_a88', 'ese_macro_ref_a_ext_a88',
      'ese_macro_ref_trd_a_a88', 'ese_macro_ref_tgt_a_a88',
    ],
  },
  csrd_vs_cps_ref: {
    title: 'Données comparatives – Norme VS',
    description:
      'Valeurs de référence sectorielles pour les métriques de la norme VS (ex-VSME), issues de la statistique publique.',
    datasets: ['csrd_vs_cps_ref_a_a88', 'csrd_vs_cps_ref_a_ext_a88'],
  },
  pcg_ges_ref: {
    title: 'Données comparatives – Alignement PCG',
    description:
      'Émissions de gaz à effet de serre par groupe de comptes du Plan comptable général.',
    datasets: ['pcg_ges_ref_a_a88', 'pcg_ges_ref_a_ext_a88'],
  },
  env_factors: {
    title: "Facteurs d'impacts monétaires",
    description:
      "Facteurs d'impacts environnementaux par euro de dépense, par division économique et par zone géographique.",
    datasets: ['env_factors_a88', 'env_factors_ext_a88'],
  },
};

/**
 * Retrouve le groupe d'un identifiant de jeu de données (ex. macro_fpt_trd -> macro_fpt),
 * afin de rediriger les anciennes URL par jeu de données vers la fiche du groupe.
 */
export function findGroupOfDataset(datasetId) {
  return Object.keys(datasetGroups).find((groupId) =>
    datasetGroups[groupId].datasets.includes(datasetId)
  );
}

export const datasetsNavigation = [
  { href: BASE_PATH, title: 'Présentation générale' },
  { href: `${BASE_PATH}/catalogue`, title: 'Catalogue des jeux de données' },
  { heading: 'Fiches descriptives' },
  ...Object.entries(datasetGroups).map(([groupId, group]) => ({
    href: `${BASE_PATH}/jeux-de-donnees/${groupId}`,
    title: group.title,
  })),
  { heading: 'Méthodes' },
  { href: `${BASE_PATH}/methodologie`, title: 'Méthodologie des empreintes' },
  { href: `${BASE_PATH}/sources-impacts-directs`, title: "Sources des comptes d'impacts directs" },
  { href: `${BASE_PATH}/sources-objectifs`, title: 'Sources des objectifs' },
  { heading: 'Référentiels' },
  { href: `${BASE_PATH}/nomenclatures`, title: 'Nomenclatures et codes' },
];

export const datasetsNavigationTitle = 'DONNÉES STATISTIQUES';

export const datasetsBreadcrumbRoot = [
  { href: '/docs', title: 'Documentation' },
  { href: BASE_PATH, title: 'Données statistiques' },
];
