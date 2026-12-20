/** Textes de l'écran Parcours, repris au mot près de maquettes/parcours.html. */
export const CAREER = {
  heading: 'Mon parcours',
  portrait: {
    src: '/images/eden-sahile-portrait.jpg',
    alt: "Portrait d'Eden Sahilé",
  },
  /** Les 3 paragraphes d'introduction, écrits à la main. Ne pas reformuler. */
  intro: [
    "J'ai commencé dans le livre en 2007, côté commercial. J'ai fait ensuite du marketing digital et de l'UX, des intégrations HTML/CSS, puis une formation de développeur fullstack, avant d'arriver au Product Ownership. Ce n'est pas une ligne droite, et rien ne s'est perdu en route. À chaque étape, j'ai appris le métier de ceux avec qui j'allais travailler ensuite.",
    'Pendant quatre ans chez Amalivre, j\u2019ai piloté quatre produits en parallèle avec six développeurs : deux sites e-commerce et deux modules de gestion commerciale. Entretiens métier, maquettes, user stories, recette.\u00a0',
    "Depuis l'été 2026, je construis. J'ai livré une première application à une cliente avec Eden IA Studio, et je développe mes propres produits IA avec Claude Code, dans un cadre que j'ai construit moi-même : règles de projet, agents de test et de revue, contrôles automatiques avant chaque livraison. Je ne tape pas le code ligne à ligne : je le dirige, je le lis et je le corrige. J'automatise aussi des processus métier avec n8n et Make.",
  ],
  /** Les 3 sections, dans l'ordre d'affichage. L'id sert d'ancre et de cible à l'observateur. */
  sections: [
    { id: 'sect-experience', label: 'Expérience' },
    { id: 'sect-competences', label: 'Compétences' },
    { id: 'sect-formation', label: 'Formation' },
  ],
  expandAllLabel: 'Tout déplier',
  collapseAllLabel: 'Tout replier',
  /** Les 3 premières expériences sont dépliées au chargement, les 12 autres repliées. */
  initiallyOpenExperiences: 3,
  footer: {
    line: 'Disponible pour un CDI.',
  },
} as const
