import InlineLink from '@/components/ui/InlineLink'
import TagList from '@/components/ui/TagList'
import { PROJECTS_SCREEN } from '@/data/projectsScreen'
import type { Project } from '@/types/project'

type ProjectRowProps = {
  project: Project
  /** Le numéro affiché, sur 2 chiffres, dans l'ordre de la liste filtrée. */
  position: number
}

export default function ProjectRow({ project, position }: ProjectRowProps) {
  return (
    <div className="-mx-[14px] flex flex-wrap items-start gap-[30px] border-t border-rule px-[14px] py-[26px] transition-colors hover:bg-hover">
      {/* Cadre vide : la page Projets n'affiche d'image pour aucun projet (runbook §1). */}
      <div
        aria-hidden="true"
        className="aspect-16/10 w-[200px] flex-[0_0_200px] border border-rule bg-surface"
      />

      <div className="flex min-w-0 flex-[999_1_400px] flex-col gap-[12px]">
        <div className="flex flex-wrap items-baseline gap-[14px]">
          <span className="text-label text-subtle">{String(position).padStart(2, '0')}</span>
          <h2 className="text-[27px] font-medium tracking-[-0.025em]">{project.name}</h2>
        </div>

        <p className="text-body leading-[1.6] text-subtle">{project.cardTagline}</p>

        <TagList tags={project.tags} />

        <div className="flex flex-wrap gap-[18px] pt-[6px]">
          {project.links.map((link) => (
            <InlineLink key={link.label} href={link.url} variant="accent">
              {link.label}
            </InlineLink>
          ))}
          <InlineLink href={`/projets/${project.slug}`} variant="muted">
            {PROJECTS_SCREEN.moreLabel}
          </InlineLink>
        </div>
      </div>
    </div>
  )
}
