import type { Project } from '@/types/project'

const maisonBuna: Project = {
  slug: 'maison-buna',
  name: 'Maison Buna',
  cardTagline:
    'Générateur de devis pour un torréfacteur de café de spécialité. Mission freelance livrée de bout en bout.',
  tags: ['B2B'],
  buildApproach:
    '[À RÉDIGER] Texte de remplissage sur la façon dont le projet a été construit, à la longueur d’une ligne.',
  links: [
    { kind: 'demo', label: 'Voir la démo', url: 'https://maison-buna-demo.onrender.com' },
    { kind: 'repo', label: 'Dépôt GitHub', url: 'https://github.com/EdenSahile/maison-buna-demo' },
  ],
  cardImage: '/images/maison-buna-devis.png',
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
    media: [
      {
        kind: 'image',
        src: '/images/maison-buna-devis.png',
        alt: 'Écran de génération d’un devis pour Maison Buna',
      },
    ],
  },
}

export default maisonBuna
