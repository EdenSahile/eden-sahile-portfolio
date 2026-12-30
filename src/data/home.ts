/**
 * Textes de l'écran d'accueil. Repris de maquettes/index.html, sauf les chiffres du
 * bandeau, réécrits par Eden le 26/12/2026.
 */
export const HOME = {
  /**
   * Les 4 blocs autour du titre, dans l'ordre de l'écran. La valeur reste une chaîne : les
   * zéros de tête comptent, et « 50+ » s'affiche tel quel.
   */
  stats: [
    { value: '50+', caption: 'Règles métier modélisées dans un seul de mes produits' },
    { value: '06', caption: 'Développeurs répartis sur 4 équipes et 4 périmètres' },
    { value: '07', caption: 'Projets conçus et construits' },
    { value: '05', caption: 'Démos en ligne, testables tout de suite' },
  ],
  /** Le titre est coupé en 3 : la partie en italique et le point final sont en accent. */
  title: {
    lead: 'Je transforme un besoin flou ',
    emphasis: 'en produit IA qui tourne',
    period: '.',
  },
  /** Les 2 phrases sont séparées : la seconde passe à la ligne, quelle que soit la largeur. */
  subtitle: {
    role: 'AI Product Builder et Product Owner.',
    claim: "Plus d'allers-retours entre la personne qui définit et celle qui construit.",
  },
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
      'Un besoin à cadrer, un prototype à construire, un poste à pourvoir : écrivez-moi, je réponds sous 24 heures maximum.',
    linkedin: { label: 'LinkedIn', href: 'https://www.linkedin.com/in/edensahile' },
    fields: {
      // Prénom et nom n'ont pas d'indication : le libellé au-dessus dit déjà quoi saisir,
      // et un exemple de nom propre fait lire le champ comme déjà rempli.
      firstName: { label: 'Prénom' },
      lastName: { label: 'Nom' },
      email: { label: 'Email', placeholder: 'prenom.nom@entreprise.fr' },
      subject: { label: 'Objet', placeholder: 'Opportunité de CDI, mission, question' },
      message: {
        label: 'Message',
        placeholder: "Dites-moi en quelques lignes de quoi il s'agit.",
      },
    },
    submitLabel: 'Envoyer',
    sendingLabel: 'Envoi en cours…',
    successMessage: 'Message envoyé. Je vous réponds sous 24 heures maximum.',
    /** Coupé en 3 : « LinkedIn » est un lien, et le site ne publie pas d'adresse email. */
    errorMessage: {
      lead: "L'envoi a échoué. Réessayez plus tard, ou écrivez-moi sur ",
      linkLabel: 'LinkedIn',
      tail: '.',
    },
  },
} as const
