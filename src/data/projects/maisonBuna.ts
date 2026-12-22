import type { Project } from '@/types/project'

const maisonBuna: Project = {
  slug: 'maison-buna',
  name: 'Maison Buna',
  cardTagline:
    'Générateur de devis pour un torréfacteur de café de spécialité. Mission freelance livrée de bout en bout.',
  tags: ['B2B', 'Mission client'],
  buildApproach: 'Conçu et piloté avec Claude Code.',
  links: [
    { kind: 'demo', label: 'Voir la démo', url: 'https://maison-buna-demo.onrender.com' },
    { kind: 'repo', label: 'Dépôt GitHub', url: 'https://github.com/EdenSahile/maison-buna-demo' },
  ],
  cardImage: '/images/maison-buna-devis.png',
  detail: {
    tagline:
      'Un générateur de devis livré de bout en bout pour une jeune entreprise de café de spécialité, de la prise de besoin à la mise en ligne.',
    meta: {
      kind: 'Mission freelance',
      status: 'Livrée et facturée, jamais mise en service',
      period: '[À RÉDIGER]',
      roleSummary: 'Cadrage, conception, pilotage de Claude Code, livraison',
    },
    problem:
      "Une jeune entreprise de café de spécialité devait produire des devis B2B avant même d'avoir une structure pour les faire. Chaque devis rédigé à la main coûte du temps, laisse passer des erreurs de calcul, et renvoie une image artisanale à des clients professionnels qu'on cherche justement à convaincre.",
    role: "J'ai mené la mission de bout en bout : prise de besoin, cadrage, conception du parcours de devis, pilotage de Claude Code pour la réalisation, puis mise en ligne et livraison.",
    decisions: [
      'Séparer le dépôt de démonstration du dépôt de production. La version publique ne contient que des données fictives et affiche une bannière DÉMO, pendant que les données réelles de la cliente restent dans un dépôt privé et figé. Montrer mon travail ne devait pas exposer le sien.',
      "Couper le déploiement automatique sur l'hébergement. Une fusion ne part pas en ligne toute seule : sur un service qu'une cliente utilise, la mise en production est une décision, pas une conséquence.",
      "Maintenir la démonstration éveillée par un appel régulier. L'hébergement gratuit met le service en veille après une période d'inactivité, et un visiteur qui attend cinquante secondes devant une page blanche en conclut que l'outil ne marche pas.",
      "Générer le PDF côté serveur plutôt que dans le navigateur, pour que le devis reçu soit identique quel que soit le poste qui l'a demandé.",
    ],
    outcome:
      "L'outil a été livré et facturé. Il n'a jamais été mis en service : la cliente n'a pas trouvé de torréfacteur et a préféré fermer son entreprise, en conservant l'outil pour une éventuelle réouverture. La démonstration publique reste en ligne et fonctionnelle.",
    stack: ['React', 'Vite', 'Node.js', 'Express', 'Puppeteer', 'Brevo', 'Render'],
    media: [
      {
        kind: 'image',
        src: '/images/maison-buna-devis.png',
        alt: "Écran de génération d'un devis pour Maison Buna",
      },
    ],
  },
}

export default maisonBuna
