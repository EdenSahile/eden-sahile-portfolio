import { ArrowLeftIcon, ArrowRightIcon } from 'lucide-react'
import Link from 'next/link'
import { PROJECTS_SCREEN } from '@/data/projectsScreen'
import type { Project } from '@/types/project'

type ProjectNavProps = {
  next: Project
}

export default function ProjectNav({ next }: ProjectNavProps) {
  const { backLabel, nextPrefix } = PROJECTS_SCREEN.detail

  return (
    <footer className="border-t border-rule">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-[24px] px-gutter py-[40px]">
        <Link
          href="/projets"
          className="inline-flex min-h-6 items-center gap-[10px] text-meta text-subtle"
        >
          <ArrowLeftIcon className="size-4" aria-hidden="true" />
          {backLabel}
        </Link>
        <Link
          href={`/projets/${next.slug}`}
          className="inline-flex items-center gap-[10px] text-[20px] font-medium"
        >
          {nextPrefix} {next.name}
          <ArrowRightIcon className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </footer>
  )
}
