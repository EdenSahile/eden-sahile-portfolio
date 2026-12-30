import type { Project } from '@/types/project'

const automatisationQa: Project = {
  slug: 'automatisation-qa',
  name: 'Automatisation QA',
  cardTagline:
    "Chaque test en échec crée automatiquement sa carte Trello, avec lien réécrit dans le Sheet qui sert d'anti-doublon.",
  tags: ['Automatisation'],
  buildApproach: 'Construit moi-même en no-code avec Make.',
  links: [{ kind: 'other', label: 'Voir le schéma', url: '/automatisation-qa-carrousel.pdf' }],
  cardImage: '/images/automatisation-qa-scenario.png',
  thumbnailCaption: 'Automatisation QA : bugs en cartes Trello',
  detail: {
    tagline:
      "Une automatisation qui fait franchir aux bugs la frontière entre mon tableur de test et le board de l'équipe de développement, sans ressaisie.",
    meta: {
      kind: 'Projet professionnel',
      status: 'Terminé',
      period: '2025-2026',
      roleSummary:
        'Diagnostic de la friction, définition des règles métier, construction du scénario',
    },
    problem:
      "Faute de QA dans l'équipe, je menais moi-même les tests fonctionnels des refontes, à mon poste de Product Owner. Chaque bug détecté était noté dans un Google Sheet, puis recréé manuellement dans Trello à chaque cycle de test. Une double saisie répétitive, source d'oublis et de doublons. La friction n'était pas la fatigue de retaper : chaque bug devait franchir une frontière entre deux rôles, mon tableur de test d'un côté, le board des développeurs de l'autre, et moi comme unique passerelle. Le coût d'un oubli ne tombait pas sur moi, il tombait sur l'équipe de développement : un bug perdu, ou deux cartes pour le même problème.",
    role: "J'ai diagnostiqué le point de friction, défini les règles métier de l'automatisation, puis construit moi-même le scénario avec Make. J'étais la seule utilisatrice du scénario, et sa sortie alimentait le board de l'équipe de développement.",
    decisions: [
      "Rendre le scénario rejouable sans créer de doublon. Un filtre écarte toute ligne qui n'est pas en statut KO, qui porte déjà un lien de carte, ou qui a déjà été traitée. Sans lui, chaque passage aurait recréé ce qui existait déjà, et c'est le premier écueil d'une automatisation déclenchée sur une ligne de tableur.",
      "Refermer la boucle plutôt que m'arrêter à la création de la carte. Le lien de la carte Trello est réinjecté dans le Sheet, pour que la source sache où en est chaque ligne. C'est ce qui sépare un simple déclencheur d'un vrai suivi.",
    ],
    outcome:
      "Plus aucune double saisie manuelle. Les tests en échec passent du Sheet à Trello automatiquement, avec titre, description et étiquettes générés depuis les colonnes du tableur. Les bugs arrivent sur le board de l'équipe sans transcription humaine, donc sans perte ni doublon.",
    stack: ['Google Sheets', 'Make (no-code)', 'Trello'],
    media: [
      {
        kind: 'image',
        src: '/images/automatisation-qa-filtre.png',
        alt: 'Le filtre « Seulement KO » du scénario Make et ses 3 conditions',
        caption:
          "Trois conditions pour qu'une carte soit créée : le test est en échec, aucune carte ne lui est encore rattachée, et la ligne n'a pas déjà été traitée. C'est ce qui rend le scénario rejouable sans produire de doublon.",
        isUncropped: true,
        width: 1436,
        height: 1420,
      },
      {
        kind: 'image',
        src: '/images/automatisation-qa-description.png',
        alt: 'Le corps de la carte Trello, composé à partir des colonnes du tableur',
        caption:
          'Les colonnes du tableur sont réinjectées dans le corps de la carte : identifiant, zone, catégorie et titre en en-tête, puis le comportement attendu face au comportement observé.',
        isUncropped: true,
        width: 1330,
        height: 1366,
      },
    ],
  },
}

export default automatisationQa
