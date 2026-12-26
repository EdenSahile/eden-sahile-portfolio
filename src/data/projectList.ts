import type { Project } from '@/types/project'
import agentServiceClient from '@/data/projects/agentServiceClient'
import automatisationQa from '@/data/projects/automatisationQa'
import crazyBurger from '@/data/projects/crazyBurger'
import flowdiff from '@/data/projects/flowdiff'
import kommit from '@/data/projects/kommit'
import maisonBuna from '@/data/projects/maisonBuna'
import storypilot from '@/data/projects/storypilot'

/**
 * L'ordre de ce tableau est l'ordre d'affichage, sur l'accueil comme sur /projets et
 * dans la navigation « projet suivant ». Les 2 premiers sont les « Travaux récents » de
 * l'accueil, les 3 premiers sa bande de vignettes.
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
