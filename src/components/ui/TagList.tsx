import type { ProjectTag } from '@/types/project'

type TagListProps = {
  tags: readonly ProjectTag[]
}

export default function TagList({ tags }: TagListProps) {
  return (
    <p className="text-label tracking-[0.02em] text-subtle">
      {tags.join('\u00a0\u00a0/\u00a0\u00a0')}
    </p>
  )
}
