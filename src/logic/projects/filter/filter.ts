import type { Project, ProjectTag } from '@/types/project'

export type ProjectFilter = {
  search: string
  /** `null` vaut « Tous » : aucun tag ne restreint la liste. */
  tag: ProjectTag | null
}

/**
 * Les écritures à confondre, appliquées au texte cherché ET aux fiches.
 * Elles s'écrivent en minuscules et sans accent. Le trait d'union disparaît (« front-end » s'écrit
 * « frontend »), toute autre ponctuation devient une espace (« Next.js » s'écrit « next js »).
 * Une ligne écrite autrement reste sans effet : seul son test le montre.
 * Chaque ligne porte sa raison, et son test dans filter.test.ts.
 */
const EQUIVALENCES: readonly (readonly [written: string, meant: string])[] = [
  // « ReactJS » est courant dans les annonces, les fiches écrivent « React ».
  ['reactjs', 'react'],
  // « React.js », « React js » et « React, JS » : sans elle, « js » ne garderait que les projets Node.js.
  ['react js', 'react'],
  // « ExpressJS » est courant dans les annonces, les fiches écrivent « Express ».
  ['expressjs', 'express'],
  // « Express.js » est le nom complet d'Express : même raison que « react js ».
  ['express js', 'express'],
  // « ViteJS » est courant dans les annonces, les fiches écrivent « Vite ».
  ['vitejs', 'vite'],
  // « Vite.js » : même raison que « react js ».
  ['vite js', 'vite'],
  // « TypeScript, JS » dans une annonce : sans elle, les projets TypeScript sans outil en « .js » disparaissent.
  ['typescript js', 'typescript'],
  // Les fiches écrivent « Next.js », lu en 2 mots : « nextjs » collé ne le trouverait pas.
  ['nextjs', 'next js'],
  // Les fiches écrivent « Node.js », lu en 2 mots : « nodejs » collé ne le trouverait pas.
  ['nodejs', 'node js'],
  // Les fiches écrivent « shadcn/ui », lu en 2 mots.
  ['shadcnui', 'shadcn ui'],
  // Le tag s'écrit « Full stack », les annonces écrivent souvent « fullstack ».
  ['fullstack', 'full stack'],
  // Les fiches écrivent « no-code », lu « nocode » : « no code Make » ne le trouverait pas.
  ['no code', 'nocode'],
  // Le tag s'écrit « Agent IA », au singulier : le pluriel ne le trouverait pas.
  ['agents ia', 'agent ia'],
  // Le métier d'Eden. Sans elle, « po » trouve « pour ». « product owner » trouve aussi « product ownership ».
  ['po', 'product owner'],
]

export function filterProjects(
  projects: readonly Project[],
  { search, tag }: ProjectFilter,
): Project[] {
  const searchWords = getWords(search)

  return projects.filter((project) => {
    const matchesSearch =
      searchWords.length === 0 || matchesSearchWords(getProjectWords(project), searchWords)
    const matchesTag = tag === null || project.tags.includes(tag)

    return matchesSearch && matchesTag
  })
}

function matchesSearchWords(
  projectWords: readonly string[],
  searchWords: readonly string[],
): boolean {
  const joinedSearch = searchWords.join('')
  if (projectWords.some((word) => word.startsWith(joinedSearch))) return true

  return searchWords.every((searchWord, index) => {
    const isLastWord = index === searchWords.length - 1
    // Un mot court suivi d'un autre doit être exact, sinon « no code » trouve « Node.js ».
    const mustBeExact = searchWord.length <= 2 && !isLastWord

    return projectWords.some((word) =>
      mustBeExact ? word === searchWord : word.startsWith(searchWord),
    )
  })
}

function getProjectWords({ name, cardTagline, tags, detail }: Project): string[] {
  // Les longs textes sont exclus : ils citent des mots pour dire leur absence.
  const searchableTexts = [
    name,
    cardTagline,
    ...tags,
    ...detail.stack,
    detail.tagline,
    detail.meta.roleSummary,
  ]

  return searchableTexts.flatMap(getWords)
}

function getWords(text: string): string[] {
  const plainText = text
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replaceAll('-', '')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()

  // Limite : dans « reactjs reactjs », les 2 occurrences partagent une espace, donc seule la 1re est remplacée.
  const unifiedText = EQUIVALENCES.reduce(
    (current, [written, meant]) => current.replaceAll(` ${written} `, ` ${meant} `),
    ` ${plainText} `,
  )

  return unifiedText.split(' ').filter((word) => word !== '')
}
