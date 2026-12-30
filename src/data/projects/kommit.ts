import type { Project } from '@/types/project'

const kommit: Project = {
  slug: 'kommit',
  name: 'Kommit',
  cardTagline:
    'Un outil de daily standup, prétexte à construire une chaîne de développement agentique.',
  tags: ['Agent IA', 'Automatisation'],
  buildApproach: 'Conçu et piloté avec Claude Code.',
  links: [
    { kind: 'demo', label: 'Voir la démo', url: 'https://kommit-frontend-eden-dev.vercel.app/' },
    {
      kind: 'repo',
      label: 'Dépôt frontend',
      url: 'https://github.com/EdenSahile/kommit-frontend-solo',
    },
    {
      kind: 'repo',
      label: 'Dépôt backend',
      url: 'https://github.com/EdenSahile/kommit-backend-solo',
    },
  ],
  cardImage: '/images/kommit-accueil.png',
  thumbnailCaption: "Kommit : daily standup d'équipe",
  detail: {
    tagline:
      "Une application de daily standup développée avec Claude Code, dont le vrai sujet est la chaîne d'agents, de règles et de garde-fous qui la construit.",
    meta: {
      kind: 'Projet personnel',
      status: 'En cours, mise en production prévue',
      period: 'Décembre 2026',
      roleSummary:
        "Conception produit, pilotage de la chaîne agentique, de l'application au déploiement.",
    },
    problem:
      "Piloter Claude Code sur un vrai projet, ce n'est pas écrire de bons prompts. C'est empêcher la chaîne de dériver : qu'elle contourne un test, qu'elle livre une PR rouge, qu'elle se croie plus maligne que la règle.",
    role: "La configuration de départ venait de ma formation. Ce que j'en ai fait est à moi : j'ai agentisé la correction d'une PR bloquée en CI, étendu la surveillance au push et non plus à la seule ouverture de PR, et fermé cinq contournements du script qui protège les tests.",
    decisions: [
      "Agentiser la correction d'une PR bloquée, plutôt que de la reprendre à la main à chaque fois.",
      "Fermer les contournements du garde-fou au lieu de compter sur la discipline : une règle qu'on peut contourner n'est pas une règle.",
      "Surveiller la CI après un push, parce qu'un échec qui n'apparaît qu'à l'ouverture d'une PR arrive trop tard.",
    ],
    outcome:
      "Les deux dépôts tournent et l'authentification fonctionne de bout en bout. Le standup lui-même reste à construire, avec un chat IA et un agenda : c'est le programme de mes deux derniers soirs, qui se termine par la mise en production. Ce que ce projet m'apprend, c'est qu'une chaîne agentique tient par ses garde-fous, pas par la qualité de ses instructions.",
    stack: [
      'React',
      'Vite',
      'TypeScript',
      'TanStack Query',
      'shadcn/ui',
      'Express',
      'Prisma',
      'PostgreSQL',
      'better-auth',
      'Zod',
      'Sentry',
      'Vercel',
      'Render',
    ],
    stackNote:
      'Deux dépôts distincts, déployés séparément : React et shadcn/ui sur Vercel, Express et Prisma sur Render.',
    media: [
      {
        kind: 'image',
        src: '/images/kommit-resume.png',
        alt: "Maquette de l'écran de daily de Kommit, avec un résumé structuré et un calendrier de l'année",
        caption:
          "Maquette de l'écran de daily : le texte écrit au fil de l'eau ressortirait en résumé structuré, ce qui a été fait, ce qui bloque, ce qui vient.",
        isUncropped: true,
        width: 1400,
        height: 1132,
      },
    ],
  },
}

export default kommit
