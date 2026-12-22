import type { Project } from '@/types/project'
import agentServiceClient from '@/data/projects/agentServiceClient'
import automatisationQa from '@/data/projects/automatisationQa'
import crazyBurger from '@/data/projects/crazyBurger'
import flowdiff from '@/data/projects/flowdiff'
import kommit from '@/data/projects/kommit'
import maisonBuna from '@/data/projects/maisonBuna'
import storypilot from '@/data/projects/storypilot'

/**
 * L'ordre de ce tableau est l'ordre d'affichage. Les 3 premiers sont ceux de la
 * bande de vignettes de l'accueil.
 *
 * Les 7 projets sont rédigés et en ligne. docs/fiches-a-rediger/ est vide.
 */
export const PROJECT_LIST: readonly Project[] = [
  flowdiff,
  storypilot,
  maisonBuna,
  agentServiceClient,
  automatisationQa,
  kommit,
  crazyBurger,
]
