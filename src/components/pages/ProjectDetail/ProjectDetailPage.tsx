import { ArrowLeftIcon } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import ProductDecisions from '@/components/pages/ProjectDetail/ProductDecisions'
import ProjectGallery from '@/components/pages/ProjectDetail/ProjectGallery'
import ProjectMeta from '@/components/pages/ProjectDetail/ProjectMeta'
import ProjectNav from '@/components/pages/ProjectDetail/ProjectNav'
import ButtonLink from '@/components/ui/ButtonLink'
import { PROJECTS_SCREEN } from '@/data/projectsScreen'
import type { Project } from '@/types/project'

type ProjectDetailPageProps = {
  project: Project
  next: Project
}

const SECTION_HEADING = 'text-label font-semibold tracking-[0.09em] text-subtle uppercase'

export default function ProjectDetailPage({ project, next }: ProjectDetailPageProps) {
  const { sections } = PROJECTS_SCREEN.detail
  const { detail } = project

  return (
    <main className="flex-1">
      <div className="mx-auto max-w-[1200px] px-[40px] pt-[40px]">
        <Link
          href="/projets"
          className="inline-flex min-h-6 items-center gap-[10px] text-meta text-subtle"
        >
          <ArrowLeftIcon className="size-4" aria-hidden="true" />
          {PROJECTS_SCREEN.detail.backLabel}
        </Link>
      </div>

      <section className="mx-auto flex max-w-[1200px] flex-wrap items-start gap-[56px] px-[40px] pt-[24px] pb-[56px]">
        <div className="flex min-w-0 flex-[999_1_520px] flex-col gap-[22px]">
          <h1 className="text-[66px] leading-[1.02] font-normal tracking-[-0.04em]">
            {project.name}
          </h1>
          <p className="max-w-[46ch] text-lead leading-[1.65] text-prose">{detail.tagline}</p>

          <div className="flex flex-wrap gap-[10px]">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center rounded-full border border-rule px-[14px] py-[6px] text-label text-muted"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-[14px] pt-[6px]">
            {project.links.map((link, index) => (
              <ButtonLink
                key={link.label}
                href={link.url}
                size="flat"
                variant={index === 0 ? 'solid' : 'outline'}
              >
                {link.label}
              </ButtonLink>
            ))}
          </div>
        </div>

        <aside className="min-w-0 flex-[1_1_300px]">
          <ProjectMeta meta={detail.meta} />
        </aside>
      </section>

      {project.cardImage ? (
        <div className="mx-auto max-w-[1200px] px-[40px] pb-[72px]">
          <Image
            src={project.cardImage}
            alt={`${project.name}, capture principale`}
            width={1175}
            height={661}
            sizes="(min-width: 1200px) 1120px, 100vw"
            className="aspect-16/9 w-full border border-rule object-cover object-left-top"
          />
        </div>
      ) : null}

      <section className="mx-auto flex max-w-[1200px] flex-col gap-[56px] px-[40px] pb-[72px]">
        <div className="flex flex-col gap-[18px]">
          <h2 className={SECTION_HEADING}>{sections.problem}</h2>
          <p className="max-w-[72ch] text-lead leading-[1.65] text-prose">{detail.problem}</p>
        </div>

        <div className="flex flex-col gap-[18px]">
          <h2 className={SECTION_HEADING}>{sections.role}</h2>
          <p className="max-w-[72ch] text-lead leading-[1.65] text-prose">{detail.role}</p>
        </div>

        <div className="flex flex-col gap-[22px]">
          <h2 className={SECTION_HEADING}>{sections.decisions}</h2>
          <ProductDecisions decisions={detail.decisions} />
        </div>

        <div className="flex flex-col gap-[18px]">
          <h2 className={SECTION_HEADING}>{sections.outcome}</h2>
          <p className="max-w-[72ch] text-lead leading-[1.65] text-prose">{detail.outcome}</p>
        </div>

        <div className="flex flex-col gap-[18px]">
          <h2 className={SECTION_HEADING}>{sections.stack}</h2>
          <ul className="m-0 flex list-none flex-wrap gap-[10px] p-0">
            {detail.stack.map((item) => (
              <li
                key={item}
                className="inline-flex items-center border border-rule px-[14px] py-[8px] text-meta text-muted"
              >
                {item}
              </li>
            ))}
          </ul>
          {detail.stackNote ? (
            <p className="max-w-[72ch] text-meta leading-[1.6] text-subtle">{detail.stackNote}</p>
          ) : null}
        </div>
      </section>

      <section className="mx-auto flex max-w-[1200px] flex-col gap-[22px] px-[40px] pb-[72px]">
        <h2 className={SECTION_HEADING}>{sections.gallery}</h2>
        <ProjectGallery media={detail.media} />
      </section>

      <ProjectNav next={next} />
    </main>
  )
}
