import type { Project } from '@/types/project'

const flowdiff: Project = {
  slug: 'flowdiff',
  name: 'FlowDiff',
  cardTagline:
    'Plateforme B2B de commande de livres pour libraires. Remises croisées, TVA du livre, règles d’éligibilité à la commande, simulation EDI.',
  tags: ['B2B', 'Règles métier'],
  buildApproach: 'Conçu et piloté avec Claude Code.',
  links: [
    { kind: 'demo', label: 'Voir la démo', url: 'https://flowdiff-demo-app.vercel.app' },
    { kind: 'repo', label: 'Dépôt GitHub', url: 'https://github.com/EdenSahile/FlowDiff' },
  ],
  cardImage: '/images/flowdiff-tableau-de-bord.png',
  thumbnailCaption: 'FlowDiff : e-commerce B2B',
  detail: {
    tagline:
      'Plateforme B2B de commande de livres pour libraires, avec les vraies règles du métier modélisées plutôt que simplifiées.',
    meta: {
      kind: 'Projet personnel',
      status: 'Terminé, démonstration en ligne',
      period: '2026',
      roleSummary: 'Cadrage, product ownership, pilotage de Claude Code',
    },
    problem:
      'Un diffuseur vend des livres aux librairies avec des conditions qui ne se résument pas à un prix. Chaque librairie a ses remises, qui varient encore selon la thématique de l’ouvrage. S’y ajoutent la TVA réduite du livre, des règles d’éligibilité à la commande liées au statut de l’ouvrage, et des échanges normalisés avec les systèmes des libraires. Dans les faits, beaucoup de commandes passent encore par téléphone ou par mail, sans que le libraire voie jamais ses propres conditions.',
    role: 'J’ai mené le cadrage de bout en bout : modélisation du domaine métier, découpage en lots, rédaction des user stories et des règles de gestion, puis pilotage de Claude Code pour la réalisation. Le travail de discovery reprend une étude que j’avais menée en 2018 pendant mon bachelor UX, actualisée depuis.',
    decisions: [
      'Modéliser les vraies règles plutôt que les simplifier. Les remises croisées par librairie et par thématique alourdissent le modèle, mais sans elles l’outil ne sert à rien en production.',
      'Modéliser l’échange EDI plutôt que de l’ignorer : une commande ne s’arrête pas à son envoi, le distributeur répond ligne par ligne, accepte, met en reliquat ou refuse. La démonstration simule ce cycle, sans connexion à un réseau réel ni à Dilicom.',
      'Valider par la démonstration. J’ai présenté l’application à un libraire, à un directeur administratif et financier et à d’autres parties prenantes, puis ajusté à chaque retour.',
      'Repousser l’assistant IA en dernier. Tant que le socle métier bougeait, un assistant RAG branché dessus n’aurait répondu que sur des règles instables.',
    ],
    outcome:
      'La plateforme est fonctionnelle : commande, tableau de bord, facturation. TypeScript strict, suite de tests automatisés, déploiement continu. Aidénia, un assistant conversationnel pour les libraires, a été prototypé puis mis de côté : sa recherche de titres dépendait d’un backend qui a depuis été retiré. Son code reste dans le dépôt, hors du build.',
    stack: [
      'React 18',
      'Vite 8',
      'TypeScript',
      'styled-components 6',
      'React Router 6',
      'Zod 4',
      'bcryptjs',
      'Vitest',
      'Playwright',
      'Vercel',
    ],
    media: [],
  },
}

export default flowdiff
