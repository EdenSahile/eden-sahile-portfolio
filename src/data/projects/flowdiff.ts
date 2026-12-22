import type { Project } from '@/types/project'

const flowdiff: Project = {
  slug: 'flowdiff',
  name: 'FlowDiff',
  cardTagline:
    'Plateforme B2B de commande de livres pour libraires. Remises croisées, TVA du livre, règles de commandabilité, messages EDI EDIFACT.',
  featuredTagline:
    'Plateforme B2B de commande de livres pour libraires. Remises croisées, TVA du livre, règles de commandabilité, messages EDI EDIFACT. Assistant RAG en cours d’intégration.',
  tags: ['B2B', 'Full stack'],
  buildApproach:
    '[À RÉDIGER] Texte de remplissage sur la façon dont le projet a été construit, à la longueur d’une ligne.',
  links: [
    { kind: 'demo', label: 'Voir la démo', url: 'https://flowdiff-demo-app.vercel.app' },
    { kind: 'repo', label: 'Dépôt GitHub', url: 'https://github.com/EdenSahile/FlowDiff' },
  ],
  cardImage: '/images/flowdiff-tableau-de-bord.png',
  detail: {
    tagline:
      'Plateforme B2B de commande de livres pour libraires, avec les vraies règles du métier modélisées plutôt que simplifiées.',
    meta: {
      kind: 'Projet personnel',
      status: 'Assistant IA en cours',
      period: '2026',
      roleSummary: 'Cadrage, product ownership, pilotage de Claude Code',
    },
    problem:
      'Un diffuseur vend des livres aux librairies avec des conditions qui ne se résument pas à un prix. Chaque librairie a ses remises, qui varient encore selon la thématique de l’ouvrage. S’y ajoutent la TVA réduite du livre, des règles de commandabilité liées au statut de l’ouvrage, et des échanges normalisés avec les systèmes des libraires. Dans les faits, beaucoup de commandes passent encore par téléphone ou par mail, sans que le libraire voie jamais ses propres conditions.',
    role: 'J’ai mené le cadrage de bout en bout : modélisation du domaine métier, découpage en lots, rédaction des user stories et des règles de gestion, puis pilotage de Claude Code pour la réalisation. Le travail de discovery reprend une étude que j’avais menée en 2018 pendant mon bachelor UX, actualisée depuis.',
    decisions: [
      'Modéliser les vraies règles plutôt que les simplifier. Les remises croisées par librairie et par thématique alourdissent le modèle, mais sans elles l’outil ne sert à rien en production.',
      'Implémenter les messages EDI EDIFACT, ORDERS et ORDRSP, pour s’insérer dans les systèmes existants des libraires au lieu de leur demander d’en changer.',
      'Valider par la démonstration. J’ai présenté l’application à un libraire, à un directeur administratif et financier et à d’autres parties prenantes, puis ajusté à chaque retour.',
      'Repousser l’assistant IA en dernier. Tant que le socle métier bougeait, un assistant RAG branché dessus n’aurait répondu que sur des règles instables.',
    ],
    outcome:
      'La plateforme est fonctionnelle : commande, tableau de bord, facturation. TypeScript strict, suite de tests automatisés, déploiement continu. Aidénia, l’assistant qui répond aux libraires à partir des CGV, de la FAQ et du catalogue, est en cours d’intégration.',
    stack: [
      'Next.js',
      'TypeScript',
      'Supabase',
      'Pinecone',
      'Embeddings OpenAI',
      'Claude',
      'Vercel',
    ],
    // L'image principale est affichée en bandeau depuis cardImage : la répéter
    // ici la ferait apparaître 2 fois sur la même fiche.
    media: [],
  },
}

export default flowdiff
