/** Textes de l'écran Projets et de la fiche détail. */
export const PROJECTS_SCREEN = {
  heading: 'Tous les projets',
  search: { label: 'Rechercher une techno ou un sujet', placeholder: 'n8n, React, devis…' },
  /** La puce qui n'applique aucun filtre. Elle vaut `tag: null` dans filterProjects. */
  allTagLabel: 'Tous',
  /** « 3 sur 7 » : le 1er nombre est le résultat du filtre, le 2e le total. */
  count: (shown: number, total: number) => `${shown} sur ${total}`,
  emptyState: {
    noMatch: (search: string) => `Aucun projet ne correspond à «\u00a0${search}\u00a0».`,
    noMatchAction: 'Voir tous les projets',
    blockedByTag: (tag: string, search: string, countWithoutTag: number) =>
      `Aucun projet ${tag} ne correspond à «\u00a0${search}\u00a0». ${countWithoutTag}\u00a0${
        countWithoutTag > 1 ? 'projets correspondent' : 'projet correspond'
      } sans ce filtre.`,
    blockedByTagAction: 'Retirer le filtre',
  },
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
