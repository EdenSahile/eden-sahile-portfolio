/** Un poste de la section Expérience de la page Parcours. */
export type Experience = {
  period: string
  company: string
  title: string
  /** Type de contrat et lieu, affichés sur une seule ligne. Ex. « Indépendant · Paris ». */
  contractAndPlace: string
  description: string
}

/** Une ligne de la section Formation. */
export type Training = {
  period: string
  school: string
  title: string
  description: string
}

/** Une ligne de la section Compétences. */
export type Skill = {
  title: string
  body: string
}
