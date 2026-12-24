import { PROJECTS_SCREEN } from '@/data/projectsScreen'
import type { ProjectTag } from '@/types/project'

type EmptyResultsProps = {
  search: string
  tag: ProjectTag | null
  /** Le nombre de projets que la recherche trouverait sans le tag. */
  countWithoutTag: number
  onRemoveTag: () => void
  onReset: () => void
}

export default function EmptyResults({
  search,
  tag,
  countWithoutTag,
  onRemoveTag,
  onReset,
}: EmptyResultsProps) {
  const { emptyState } = PROJECTS_SCREEN
  const isBlockedByTag = tag !== null && countWithoutTag > 0

  return (
    <div className="flex flex-col items-start gap-[20px] border-t border-rule py-[40px]">
      <p className="text-lead wrap-anywhere text-subtle">
        {isBlockedByTag
          ? emptyState.blockedByTag(tag, search, countWithoutTag)
          : emptyState.noMatch(search)}
      </p>
      <button
        type="button"
        onClick={isBlockedByTag ? onRemoveTag : onReset}
        className="inline-flex min-h-[44px] items-center rounded-full border border-edge px-[22px] text-meta text-ink"
      >
        {isBlockedByTag ? emptyState.blockedByTagAction : emptyState.noMatchAction}
      </button>
    </div>
  )
}
