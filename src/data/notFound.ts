/** Textes de la page servie quand une adresse ne correspond à aucune page du site. */
export const NOT_FOUND = {
  heading: 'Page introuvable',
  intro: 'Cette adresse ne correspond à aucune page du site.',
  /** Les 2 sorties, dans l'ordre d'affichage, même hiérarchie que les boutons de l'accueil. */
  actions: [
    { label: "Retour à l'accueil", href: '/', variant: 'solid' },
    { label: 'Voir tous les projets', href: '/projets', variant: 'outline' },
  ],
} as const
