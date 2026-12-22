import type { Project } from '@/types/project'

const kommit: Project = {
  slug: 'kommit',
  name: 'Kommit',
  cardTagline:
    '[À RÉDIGER] Accroche de carte, environ deux phrases courtes, à la longueur de celles des autres projets.',
  tags: ['Full stack'],
  buildApproach:
    '[À RÉDIGER] Texte de remplissage sur la façon dont le projet a été construit, à la longueur d’une ligne.',
  links: [
    { kind: 'demo', label: 'Voir la démo', url: 'https://kommit-frontend-eden-dev.vercel.app' },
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
  detail: {
    tagline:
      '[À RÉDIGER] Accroche de la fiche détail, une phrase un peu plus longue que celle de la carte, qui pose ce que fait le projet.',
    meta: {
      kind: '[À RÉDIGER]',
      status: '[À RÉDIGER]',
      period: '[À RÉDIGER]',
      roleSummary: '[À RÉDIGER] Les rôles tenus, en une ligne',
    },
    problem:
      '[À RÉDIGER] Texte de remplissage pour la section Le problème. Il occupe le volume du texte définitif, environ quatre à six phrases, afin que la mise en page soit éprouvée au bon volume. Texte de remplissage. Texte de remplissage. Texte de remplissage, à remplacer avant toute mise en ligne.',
    role: '[À RÉDIGER] Texte de remplissage pour la section Mon rôle. Il occupe le volume du texte définitif, environ trois phrases. Texte de remplissage, à remplacer avant toute mise en ligne.',
    decisions: [
      '[À RÉDIGER] Première décision produit. Texte de remplissage à la longueur d’une décision réelle, soit deux phrases environ.',
      '[À RÉDIGER] Deuxième décision produit. Texte de remplissage à la longueur d’une décision réelle, soit deux phrases environ.',
      '[À RÉDIGER] Troisième décision produit. Texte de remplissage à la longueur d’une décision réelle, soit deux phrases environ.',
    ],
    outcome:
      '[À RÉDIGER] Texte de remplissage pour la section Le résultat. Il occupe le volume du texte définitif, environ trois phrases. Texte de remplissage, à remplacer avant toute mise en ligne.',
    stack: ['[À RÉDIGER]'],
    stackNote:
      'Le backend est déployé sur Render et renvoie du JSON brut : il n’a pas d’interface à montrer, donc aucun lien de démo ne pointe dessus.',
    media: [],
  },
}

export default kommit
