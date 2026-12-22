import type { Project } from '@/types/project'
import agentServiceClient from '@/data/projects/agentServiceClient'
import automatisationQa from '@/data/projects/automatisationQa'
import flowdiff from '@/data/projects/flowdiff'
import maisonBuna from '@/data/projects/maisonBuna'
import storypilot from '@/data/projects/storypilot'

/**
 * L'ordre de ce tableau est l'ordre d'affichage. Les 3 premiers sont ceux de la
 * bande de vignettes de l'accueil.
 *
 * 2 projets attendent leur rédaction et vivent dans docs/fiches-a-rediger/ :
 * crazyBurger et kommit. Leurs tags, leurs liens et leurs noms sont déjà
 * justes ; seuls leurs textes manquent. Les remettre ici et déplacer le
 * fichier dans src/data/projects/ suffira à les réafficher.
 */
export const PROJECT_LIST: readonly Project[] = [
  flowdiff,
  storypilot,
  maisonBuna,
  agentServiceClient,
  automatisationQa,
]
