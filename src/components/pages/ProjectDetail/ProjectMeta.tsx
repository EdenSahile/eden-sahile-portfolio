import { PROJECTS_SCREEN } from '@/data/projectsScreen'
import type { ProjectDetail } from '@/types/project'

type ProjectMetaProps = {
  meta: ProjectDetail['meta']
}

export default function ProjectMeta({ meta }: ProjectMetaProps) {
  const { metaLabels } = PROJECTS_SCREEN.detail
  const rows = [
    { label: metaLabels.kind, value: meta.kind, isAccent: false },
    { label: metaLabels.status, value: meta.status, isAccent: true },
    { label: metaLabels.period, value: meta.period, isAccent: false },
    { label: metaLabels.roleSummary, value: meta.roleSummary, isAccent: false },
  ]

  return (
    // Le filet du bas ferme la liste : la maquette pose 4 border-top et 1 border-bottom.
    // Sous 768 px, la marge droite des lignes est ce que le bouton de retour prend à la gouttière.
    <dl className="m-0 border-b border-rule">
      {rows.map(({ label, value, isAccent }) => (
        <div
          key={label}
          className="flex justify-between gap-[18px] border-t border-rule py-[14px] pr-[calc(var(--spacing-back-to-top)+var(--spacing-back-to-top-inset)-var(--spacing-gutter))] md:pr-0"
        >
          <dt className="shrink-0 text-meta whitespace-nowrap text-subtle">{label}</dt>
          <dd className={`m-0 text-right text-meta ${isAccent ? 'text-accent' : ''}`}>{value}</dd>
        </div>
      ))}
    </dl>
  )
}
