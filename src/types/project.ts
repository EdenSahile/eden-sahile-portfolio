/** Le vocabulaire des tags. Un tag hors de cette liste ne compile pas. */
export type ProjectTag =
  | 'Produit IA'
  | 'Agent IA'
  | 'RAG'
  | 'Automatisation'
  | 'Full stack'
  | 'B2B'
  | 'Code manuel'

export type ProjectLink = {
  label: string
  url: string
}

export type ProjectMedia =
  | { kind: 'image'; src: string; alt: string }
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
  media: readonly ProjectMedia[]
}

export type Project = {
  slug: string
  name: string
  cardTagline: string
  tags: readonly ProjectTag[]
  buildApproach: string
  /** De 0 à 3 liens. Un projet sans lien a un tableau vide. */
  links: readonly ProjectLink[]
  cardImage?: string
  detail: ProjectDetail
}
