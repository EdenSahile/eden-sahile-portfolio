/** Le vocabulaire des tags. Un tag hors de cette liste ne compile pas. */
export type ProjectTag =
  | 'Produit IA'
  | 'Agent IA'
  | 'RAG'
  | 'Automatisation'
  | 'Règles métier'
  | 'B2B'
  | 'Mission client'
  | 'Code manuel'

/**
 * Ce que le lien ouvre. Le comportement se décide là-dessus, jamais sur le libellé.
 * L'union ne distingue que ce sur quoi le code agit : seul FeaturedProject choisit,
 * et il ne cherche que la démo. `other` assume d'être le fourre-tout. Le jour où une
 * fiche devra traiter un type à part, l'ajouter ici fera échouer le build aux endroits
 * à reprendre.
 */
export type ProjectLinkKind = 'demo' | 'repo' | 'other'

export type ProjectLink = {
  kind: ProjectLinkKind
  label: string
  url: string
}

/** Affichée sous l'image. L'alt reste le texte alternatif, lui ne s'affiche pas. */
type ProjectImageBase = { kind: 'image'; src: string; alt: string; caption?: string }

export type ProjectMedia =
  | (ProjectImageBase & { isUncropped?: false; width?: never; height?: never })
  // Une image non recadrée garde son format, donc elle doit donner ses dimensions réelles :
  // sans elles, la place réservée est fausse et la page saute au chargement.
  | (ProjectImageBase & { isUncropped: true; width: number; height: number })
  | { kind: 'video'; videoId: string; poster: string; title: string }

export type ProjectDetail = {
  tagline: string
  meta: {
    kind: string
    status: string
    period: string
    roleSummary: string
  }
  problem: string
  role: string
  decisions: readonly string[]
  outcome: string
  stack: readonly string[]
  /** Note libre sous l'encart Stack, pour ce qu'un nom de techno ne dit pas. */
  stackNote?: string
  /** Le point du projet, en une phrase, mis en avant au-dessus des décisions. */
  keyPoint?: string
  media: readonly ProjectMedia[]
}

export type Project = {
  slug: string
  name: string
  cardTagline: string
  /** L'accroche du bloc « Travaux récents » de l'accueil, quand elle diffère de cardTagline. */
  featuredTagline?: string
  tags: readonly ProjectTag[]
  buildApproach: string
  /** De 0 à 3 liens. Un projet sans lien a un tableau vide. */
  links: readonly ProjectLink[]
  cardImage?: string
  /** La légende sous la vignette, dans la bande de l'accueil. Les captures seules ne disent
      pas quel produit elles montrent. */
  thumbnailCaption?: string
  detail: ProjectDetail
}
