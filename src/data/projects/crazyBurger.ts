import type { Project } from '@/types/project'

const crazyBurger: Project = {
  slug: 'crazy-burger',
  name: 'Crazy Burger',
  cardTagline: "L'application React que je code moi-même, ticket par ticket.",
  tags: ['Code manuel'],
  buildApproach: 'Codé manuellement.',
  links: [{ kind: 'demo', label: 'Voir la démo', url: 'https://crazy-burger-plum.vercel.app/' }],
  cardImage: '/images/crazy-burger-menu.png',
  thumbnailCaption: 'Crazy Burger : React codé à la main',
  detail: {
    tagline:
      "Une application de commande de burgers et son panel d'administration, écrite à la main pour comprendre de l'intérieur le code que je pilote ailleurs.",
    meta: {
      kind: 'Projet de formation',
      status: 'En cours',
      period: '2026',
      roleSummary: "Développement front, de l'authentification au panel admin.",
    },
    problem: "Je pilote mes projets avec Claude, et je ne voulais pas le faire à l'aveugle.",
    role: "J'écris le code à la main, ticket par ticket, une branche par fonctionnalité et une PR à chaque fois. J'avais déjà suivi ce parcours accompagnée ; je l'ai repris seule depuis le début, ce qui est la seule façon de savoir ce qu'on a réellement acquis.",
    decisions: [
      "Reprendre le parcours seule après l'avoir suivi accompagnée, plutôt que de considérer l'exercice comme acquis.",
      "Coder sans assistance d'IA, contrairement à tous mes autres projets, puisque c'est précisément ce que cet exercice doit m'apporter.",
    ],
    outcome:
      "Authentification, menu, panier et panel admin avec ajout et suppression de produits. La modification en temps réel est la fonctionnalité en cours. Il n'y a pas de paiement, et il n'y en aura pas : ce n'est pas l'objet. Restent la persistance en base, les animations et la fin du panel. Ce que ce projet m'a laissé, au-delà de React, c'est de pouvoir contredire l'IA : je lis le code qu'elle produit, je comprends comment mes composants fonctionnent, et je sais reconnaître quand ce qu'on me propose ne va pas.",
    stack: ['React', 'Vite', 'styled-components', 'React Router'],
    media: [],
  },
}

export default crazyBurger
