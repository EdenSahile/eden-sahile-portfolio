/**
 * Textes de l'écran d'accueil. Repris de maquettes/index.html, sauf les chiffres du
 * bandeau, réécrits par Eden le 26/12/2026.
 */
export const HOME = {
  /**
   * Les 4 blocs autour du titre, dans l'ordre de l'écran. La valeur reste une chaîne : les
   * zéros de tête comptent, et « 50+ » s'affiche tel quel. Ne pas réordonner sans lire la
   * coupe de HomePage.tsx, qui s'appuie sur cet ordre pour séparer les 2 « 04 ».
   */
  stats: [
    { value: '50+', caption: 'Règles métier modélisées sur un seul produit' },
    { value: '04', caption: 'Démos en ligne, testables tout de suite' },
    { value: '04', caption: "Ans d'IA dans mon travail quotidien" },
    { value: '07', caption: 'Projets conçus et construits' },
  ],
  /** Le titre est coupé en 3 : la partie en italique et le point final sont en accent. */
  title: {
    lead: 'Je transforme un besoin flou ',
    emphasis: 'en produit IA qui tourne',
    period: '.',
  },
  subtitle:
    "AI Product Builder et Product Owner. Plus d'allers-retours entre la personne qui définit et celle qui construit.",
  ctas: [
    { label: 'Voir mes projets', href: '/projets', variant: 'solid' },
    { label: 'Mon parcours', href: '/parcours', variant: 'outline' },
  ],
  featured: {
    heading: 'Travaux récents',
    allProjects: { label: 'Tous les projets', href: '/projets' },
    demoLabel: 'Voir la démo',
    moreLabel: 'En savoir plus',
  },
  contact: {
    heading: 'Parlons de votre produit.',
    intro:
      'Un besoin à cadrer, un prototype à construire, un poste à pourvoir : écrivez-moi, je réponds sous 48 heures.',
    linkedin: { label: 'LinkedIn', href: 'https://www.linkedin.com/in/edensahile' },
    fields: {
      firstName: { label: 'Prénom', placeholder: 'Camille' },
      lastName: { label: 'Nom', placeholder: 'Dupont' },
      email: { label: 'Email', placeholder: 'camille.dupont@exemple.fr' },
      subject: { label: 'Objet', placeholder: 'Opportunité de CDI, mission, question' },
      message: {
        label: 'Message',
        placeholder: "Dites-moi en quelques lignes de quoi il s'agit.",
      },
    },
    submitLabel: 'Envoyer',
    sendingLabel: 'Envoi en cours…',
    successMessage: 'Message envoyé. Je réponds sous 48 heures.',
    errorMessage: "L'envoi a échoué. Réessaie plus tard.",
  },
} as const
