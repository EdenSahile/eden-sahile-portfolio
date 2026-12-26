import type { Project } from '@/types/project'
import agentServiceClient from '@/data/projects/agentServiceClient'
import automatisationQa from '@/data/projects/automatisationQa'
import crazyBurger from '@/data/projects/crazyBurger'
import flowdiff from '@/data/projects/flowdiff'
import kommit from '@/data/projects/kommit'
import maisonBuna from '@/data/projects/maisonBuna'
import storypilot from '@/data/projects/storypilot'

/**
 * L'ordre de ce tableau pilote l'accueil, /projets et la navigation « projet suivant ».
 * Ce qu'en prend chaque partie de l'accueil se lit dans HomePage.tsx.
 *
 * Les 7 projets sont rédigés et en ligne. docs/fiches-a-rediger/ est vide.
 */
export const PROJECT_LIST: readonly Project[] = [
  storypilot,
  flowdiff,
  maisonBuna,
  agentServiceClient,
  automatisationQa,
  kommit,
  crazyBurger,
]
