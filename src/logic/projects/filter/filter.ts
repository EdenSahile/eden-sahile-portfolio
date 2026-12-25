import type { Project, ProjectTag } from '@/types/project'

export type ProjectFilter = {
  search: string
  /** `null` vaut « Tous » : aucun tag ne restreint la liste. */
  tag: ProjectTag | null
}

export function filterProjects(
  projects: readonly Project[],
  { search, tag }: ProjectFilter,
): Project[] {
  const wordsByProject = new Map(projects.map((project) => [project, getProjectWords(project)]))
  const allProjectWords = [...wordsByProject.values()].flat()
  const searchWords = getSearchWords(search).map((word) =>
    dropUnknownJsSuffix(word, allProjectWords),
  )

  return projects.filter((project) => {
    const matchesSearch =
      searchWords.length === 0 || matchesSearchWords(wordsByProject.get(project) ?? [], searchWords)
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

function getSearchWords(search: string): string[] {
  const words = normalizeText(search)
    .split(/[\s/,;]+/)
    .map((word) => word.replace(/[^\p{L}\p{N}]/gu, ''))
    .filter((word) => word !== '')

  return joinJsToPreviousWord(words)
}

/** « React js » se lit « React.js ». Le « j » seul couvre la saisie en cours. */
function joinJsToPreviousWord(words: readonly string[]): string[] {
  return words.reduce<string[]>((joined, word) => {
    const previousWord = joined.at(-1)
    if (previousWord === undefined || !/^js?$/.test(word)) return [...joined, word]

    return [...joined.slice(0, -1), previousWord + word]
  }, [])
}

/** « React.js » cherche « react » quand aucun projet n'écrit « React.js ». Sous 3 lettres, « DJ » deviendrait « d ». */
function dropUnknownJsSuffix(searchWord: string, allProjectWords: readonly string[]): string {
  const isKnown = allProjectWords.some((word) => word.startsWith(searchWord))

  return isKnown ? searchWord : searchWord.replace(/^(.{3,})js?$/, '$1')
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

  return searchableTexts.flatMap(getTextWords)
}

function getTextWords(text: string): string[] {
  const words = normalizeText(text)
    .split(/[^\p{L}\p{N}-]+/u)
    .map((word) => word.replaceAll('-', ''))
    .filter((word) => word !== '')
  // « next » + « js » donne « nextjs », pour trouver Next.js écrit sans le point.
  const joinedPairs = words.slice(1).map((word, index) => words[index] + word)

  return [...words, ...joinedPairs]
}

function normalizeText(text: string): string {
  return text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
}
