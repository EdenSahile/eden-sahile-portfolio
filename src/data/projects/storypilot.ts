import type { Project } from '@/types/project'

const storypilot: Project = {
  slug: 'storypilot',
  name: 'StoryPilot AI',
  cardTagline: 'Générateur de user stories en Gherkin, sortie en streaming.',
  featuredTagline:
    'Générateur de user stories qui transforme un brief métier en stories au format Gherkin, par l’API Claude en streaming, avec un RAG sur les documents de l’entreprise. Utilisé dans mon poste de Product Owner.',
  tags: ['Produit IA', 'RAG'],
  buildApproach: 'Conçu et piloté avec Claude Code.',
  links: [
    { kind: 'demo', label: 'Voir la démo', url: 'https://storypilot-ai.vercel.app' },
    { kind: 'repo', label: 'Dépôt GitHub', url: 'https://github.com/EdenSahile/StoryPilot-ai' },
  ],
  cardImage: '/images/storypilot-redaction-brief.png',
  thumbnailCaption: 'StoryPilot : générateur de user stories',
  detail: {
    tagline:
      'Un générateur de user stories en Gherkin, né d’un besoin que je rencontrais chaque semaine dans mon propre travail de Product Owner.',
    meta: {
      kind: 'Projet personnel',
      status: 'En ligne, développement terminé',
      period: '2025',
      roleSummary: 'Conception, product ownership, pilotage de Claude Code',
    },
    problem:
      'Écrire des user stories en Gherkin prend du temps, et ce temps se répète à chaque ticket. Dans l’équipe, ce n’était pas le métier de tout le monde : le développeur alternant devait en rédiger sans que ce soit sa spécialité, et la qualité dépendait de qui tenait le clavier ce jour-là.',
    role: 'J’ai conçu l’outil, défini son modèle de sortie et son comportement, puis piloté Claude Code pour le construire. Je l’ai utilisé dans mon propre travail de Product Owner avant de le proposer dans mon équipe.',
    decisions: [
      'L’utiliser sans son RAG chez mon employeur. La recherche documentaire existe dans l’outil, mais l’activer aurait envoyé des informations confidentielles vers un service tiers. J’ai préféré me priver de la fonction que j’avais construite plutôt que d’exposer ces données : le RAG n’a servi que sur mes propres données de test et dans la version portfolio.',
      'Sortir le texte en streaming plutôt que d’attendre la génération complète. Une attente silencieuse sur une génération longue donne l’impression que l’outil est bloqué.',
      'Adapter le nombre de stories à la longueur du brief, au lieu d’un nombre fixe. Un brief court qui produit huit stories en invente, un brief riche qui en produit trois en perd.',
      'Verrouiller la démonstration publique : import et suppression désactivés. Un visiteur peut essayer l’outil sans pouvoir l’abîmer pour le suivant.',
    ],
    outcome:
      'Les user stories sortent avec leurs critères d’acceptation en Gherkin, dans un format exploitable tel quel. Je n’avais pas à le reprendre, seulement à ajuster le contenu : retirer un scénario, en ajouter un que le brief n’avait pas prévu. L’outil prend en charge la rédaction, la décision produit reste la mienne. Je m’en suis servie sur toutes les stories que j’ai écrites. Côté données, la recherche s’appuie sur une entreprise inventée : 8 documents, de la politique de livraison à la charte qualité fournisseurs. Aucun document d’employeur n’a jamais été indexé ni envoyé à un modèle.',
    stack: ['React', 'Vite', 'API Claude', 'Pinecone', 'Embeddings OpenAI', 'Vercel'],
    media: [],
  },
}

export default storypilot
