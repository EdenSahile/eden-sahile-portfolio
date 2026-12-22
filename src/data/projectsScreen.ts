/** Textes de l'écran Projets et de la fiche détail. */
export const PROJECTS_SCREEN = {
  heading: 'Tous les projets',
  search: { label: 'Rechercher', placeholder: 'Nom du projet' },
  /** La puce qui n'applique aucun filtre. Elle vaut `tag: null` dans filterProjects. */
  allTagLabel: 'Tous',
  /** « 3 sur 7 » : le 1er nombre est le résultat du filtre, le 2e le total. */
  count: (shown: number, total: number) => `${shown} sur ${total}`,
  emptyState: 'Aucun projet ne correspond à cette recherche.',
  moreLabel: 'En savoir plus',
  detail: {
    metaLabels: {
      kind: 'Type',
      status: 'Statut',
      period: 'Période',
      roleSummary: 'Mon rôle',
    },
    sections: {
      problem: 'Le problème',
      role: 'Mon rôle',
      decisions: 'Décisions produit',
      outcome: 'Le résultat',
      stack: 'Stack',
      gallery: 'Images et démos',
    },
    backLabel: 'Tous les projets',
    nextPrefix: 'Projet suivant,',
  },
} as const
