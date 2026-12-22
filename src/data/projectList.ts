import type { Project } from '@/types/project'
import agentServiceClient from '@/data/projects/agentServiceClient'
import automatisationQa from '@/data/projects/automatisationQa'
import crazyBurger from '@/data/projects/crazyBurger'
import flowdiff from '@/data/projects/flowdiff'
import maisonBuna from '@/data/projects/maisonBuna'
import storypilot from '@/data/projects/storypilot'

/**
 * L'ordre de ce tableau est l'ordre d'affichage. Les 3 premiers sont ceux de la
 * bande de vignettes de l'accueil.
 *
 * 1 projet attend sa rédaction et vit dans docs/fiches-a-rediger/ : kommit.
 * Ses tags, ses liens et son nom sont déjà justes ; seuls ses textes manquent.
 * Le remettre ici et déplacer le fichier dans src/data/projects/ suffira à le
 * réafficher.
 */
export const PROJECT_LIST: readonly Project[] = [
  flowdiff,
  storypilot,
  maisonBuna,
  agentServiceClient,
  automatisationQa,
  crazyBurger,
]
