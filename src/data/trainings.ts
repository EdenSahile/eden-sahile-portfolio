import type { Training } from '@/types/career'

/** Les 7 formations, dans l'ordre de maquettes/parcours.html. */
export const TRAININGS: readonly Training[] = [
  {
    period: 'Août 2026 → aujourd’hui',
    school: 'ViDev',
    title: 'Développement agentique avec Claude Code',
    description:
      "Formation pratique en développement agentique avec Claude Code, appliquée à la structuration et au développement d'un projet full-stack personnel.\n\n• Pilotage d'un dispositif agentique complet : contexte et mémoire projet (CLAUDE.md), règles, skills, hooks et sous-agents spécialisés\n• Orchestration d'agents frontend, backend, tests et revue de code\n• Intégration de maquettes Figma en composants, via MCP\n• CI GitHub Actions (lint, typecheck, build, tests unitaires) et déploiement continu Vercel\n• Enchaînement d'un ticket de la maquette à la pull request ouverte",
  },
  {
    period: 'Déc. 2025 → aujourd’hui',
    school: 'ViDev',
    title: 'React en entreprise',
    description:
      'Formation React en contexte professionnel, menée ticket par ticket sur une application complète.\n\nReprise en 2026 pour coder à la main en parallèle de ma pratique du développement agentique, et rester capable de lire, juger et corriger ce que produisent les agents.\n\nWorkflow Scrum et GitHub Flow, branches, pull requests et revue, intégration de maquettes Figma, Context API, useRef, useEffect, react-router, styled-components, investigation de bug.',
  },
  {
    period: 'Janv. → avr. 2025',
    school: "L'Agiliste",
    title: 'Gestion de projet agile avec Scrum, initiation et perfectionnement',
    description:
      "• Réaliser l'expression des besoins du client\n• Choisir les pratiques agiles les plus adaptées\n• Communiquer une vision inspirante et planifier la démarche agile\n• Organiser les formats de réunion adaptés\n• Piloter le projet en suivant l'avancée des travaux\n• Évaluer la solution en mesurant les écarts et conduire des rétrospectives constructives\n• Accompagner la performance collective des équipes",
  },
  {
    period: 'Févr. → juil. 2022',
    school: 'Alphorm',
    title: 'React JS',
    description:
      'Parcours React : JSX et composants, props et state, hooks, gestion des événements, rendu conditionnel, listes et clés, formulaires, React Router, patterns avancés, gestion des erreurs, performance et accessibilité.\n\nMis en pratique depuis sur quatre projets React : StoryPilot AI, FlowDiff, Maison Buna et Kommit.',
  },
  {
    period: 'Sept. 2021 → janv. 2022',
    school: "École O'clock",
    title: 'Développeur web fullstack',
    description:
      "Bootcamp développeur fullstack, 476 heures.\n\nJavaScript, React, Node.js / Express, API REST, PostgreSQL, architecture MVC, authentification et droits d'accès, Git / GitHub, déploiement.",
  },
  {
    period: '2018 → 2019',
    school: 'Sup de Création, groupe INSEEC',
    title: 'Bachelor concepteur en communication visuelle, spécialité UX Design',
    description:
      "Reprise d'études.\n\nPRODUIT ET UX\n• UX/UI, design thinking, gestion de projet digital, gestion de projet applications mobiles\n\nDÉVELOPPEMENT\n• HTML, CSS, Bootstrap, développement d'applications mobiles\n\nMARKETING DIGITAL ET DATA\n• SEO, SEA, SMO, audit de site web, Search Console, Google Analytics, e-CRM et data, stratégie digitale (veille, e-réputation, personae, écosystème digital)\n\nCRÉATION ET COMMUNICATION\n• Motion design (After Effects), PAO (Photoshop, Illustrator), community management, influence digitale",
  },
  {
    period: '2018',
    school: 'Sup de Pub',
    title: 'Certificat développement, marketing digital et PAO',
    description: 'Certificat de deux mois.',
  },
]
