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
  const needle = search.trim().toLowerCase()

  return projects.filter((project) => {
    const matchesSearch = needle === '' || project.name.toLowerCase().includes(needle)
    const matchesTag = tag === null || project.tags.includes(tag)

    return matchesSearch && matchesTag
  })
}
