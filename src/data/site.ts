/** Libellés partagés par les 4 écrans. */
export const SITE = {
  name: 'Eden Sahilé',
  /** L'initiale de la pastille citron de l'en-tête. */
  initial: 'E',
  nav: [
    { label: 'Projets', href: '/projets' },
    { label: 'Parcours', href: '/parcours' },
    { label: 'Contact', href: '/#contact' },
  ],
  contactCta: { label: 'Me contacter', href: '/#contact' },
  projectsCta: { label: 'Voir mes projets', href: '/projets' },
  backToTop: {
    href: '#haut',
    /** Décrit l'action, pas l'icône (ui.md). */
    label: 'Remonter en haut de la page',
  },
} as const
