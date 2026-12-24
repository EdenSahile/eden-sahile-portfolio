'use client'

import { useRef, useState } from 'react'
import EmptyResults from '@/components/pages/Projects/EmptyResults'
import ProjectRow from '@/components/pages/Projects/ProjectRow'
import { PROJECTS_SCREEN } from '@/data/projectsScreen'
import { PROJECT_TAGS } from '@/data/tags'
import { filterProjects } from '@/logic/projects/filter/filter'
import type { Project, ProjectTag } from '@/types/project'

type ProjectFiltersProps = {
  projects: readonly Project[]
}

const PILL_BASE =
  'inline-flex min-h-[44px] items-center rounded-full px-[16px] py-[9px] text-meta font-medium'

export default function ProjectFilters({ projects }: ProjectFiltersProps) {
  const [search, setSearch] = useState('')
  const [tag, setTag] = useState<ProjectTag | null>(null)

  const resultsRef = useRef<HTMLDivElement>(null)

  const shown = filterProjects(projects, { search, tag })
  const countWithoutTag = filterProjects(projects, { search, tag: null }).length

  function removeTag() {
    setTag(null)
    // Le bouton cliqué disparaît : sans ça, le focus clavier repart en haut de la page.
    resultsRef.current?.focus()
  }

  function resetFilters() {
    setSearch('')
    removeTag()
  }

  // Une puce qui ne renverrait aucun projet n'a pas à s'afficher. PROJECT_TAGS garde
  // son rôle : il donne l'ordre, pas la liste. Les puces reviennent donc d'elles-mêmes
  // le jour où un projet portant le tag rejoint PROJECT_LIST.
  const availableTags = PROJECT_TAGS.filter((candidate) =>
    projects.some((project) => project.tags.includes(candidate)),
  )

  return (
    <>
      <div className="flex flex-wrap items-end gap-[36px]">
        <div className="flex min-w-0 flex-[999_1_340px] flex-col gap-[10px]">
          <label
            htmlFor="q"
            className="text-field font-medium tracking-[0.09em] text-subtle uppercase"
          >
            {PROJECTS_SCREEN.search.label}
          </label>
          <input
            id="q"
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder={PROJECTS_SCREEN.search.placeholder}
            className="w-full border-0 border-b border-rule bg-transparent pb-[12px] text-[24px] text-ink outline-none focus-visible:border-accent"
          />
        </div>
        <p role="status" className="mb-[14px] flex-[0_0_auto] text-meta text-subtle">
          {PROJECTS_SCREEN.count(shown.length, projects.length)}
        </p>
      </div>

      <div className="flex flex-wrap gap-[10px]">
        <button
          type="button"
          onClick={() => setTag(null)}
          aria-pressed={tag === null}
          className={`${PILL_BASE} ${
            tag === null
              ? 'border border-accent bg-accent text-canvas'
              : 'border border-rule text-muted'
          }`}
        >
          {PROJECTS_SCREEN.allTagLabel}
        </button>

        {availableTags.map((candidate) => (
          <button
            key={candidate}
            type="button"
            onClick={() => setTag(candidate)}
            aria-pressed={tag === candidate}
            className={`${PILL_BASE} ${
              tag === candidate
                ? 'border border-accent bg-accent text-canvas'
                : 'border border-rule text-muted'
            }`}
          >
            {candidate}
          </button>
        ))}
      </div>

      <div ref={resultsRef} tabIndex={-1} className="pt-[10px]">
        {/* Toujours monté : un lecteur d'écran n'annonce que ce qui change dans une zone déjà là. */}
        <div role="status">
          {shown.length === 0 && (
            <EmptyResults
              search={search.trim()}
              tag={tag}
              countWithoutTag={countWithoutTag}
              onRemoveTag={removeTag}
              onReset={resetFilters}
            />
          )}
        </div>
        {shown.map((project, index) => (
          <ProjectRow key={project.slug} project={project} position={index + 1} />
        ))}
      </div>
    </>
  )
}
