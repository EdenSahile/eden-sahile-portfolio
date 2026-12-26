import { ArrowLeftIcon } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import ProductDecisions from '@/components/pages/ProjectDetail/ProductDecisions'
import ProjectGallery from '@/components/pages/ProjectDetail/ProjectGallery'
import ProjectMeta from '@/components/pages/ProjectDetail/ProjectMeta'
import ProjectNav from '@/components/pages/ProjectDetail/ProjectNav'
import ButtonLink from '@/components/ui/ButtonLink'
import ContactCall from '@/components/ui/ContactCall'
import { PROJECTS_SCREEN } from '@/data/projectsScreen'
import type { Project } from '@/types/project'

type ProjectDetailPageProps = {
  project: Project
  next: Project
}

const HEADING_BASE = 'text-label font-semibold tracking-[0.09em] uppercase'
/** Les 4 sections du récit sont en accent, l'encart Stack et la galerie en gris. */
const SECTION_HEADING = `${HEADING_BASE} text-accent`
const ASIDE_HEADING = `${HEADING_BASE} text-subtle`

export default function ProjectDetailPage({ project, next }: ProjectDetailPageProps) {
  const { sections } = PROJECTS_SCREEN.detail
  const { detail } = project

  return (
    <main className="flex-1">
      <div className="mx-auto max-w-[1200px] px-gutter pt-[40px]">
        <Link
          href="/projets"
          className="inline-flex min-h-6 items-center gap-[10px] text-meta text-subtle"
        >
          <ArrowLeftIcon className="size-4" aria-hidden="true" />
          {PROJECTS_SCREEN.detail.backLabel}
        </Link>
      </div>

      <section className="mx-auto flex max-w-[1200px] flex-wrap items-start gap-[56px] px-gutter pt-[24px] pb-[56px]">
        <div className="flex min-w-0 flex-[999_1_520px] flex-col gap-[24px]">
          <h1 className="text-title leading-[1.02] font-normal tracking-[-0.04em] hyphens-auto md:text-[66px]">
            {project.name}
          </h1>
          <p className="max-w-[46ch] text-[21px] leading-[1.55] text-ink">{detail.tagline}</p>

          <div className="flex flex-wrap gap-[9px]">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center rounded-full border border-rule px-[14px] py-[7px] text-label font-medium text-subtle"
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

        <div className="min-w-0 flex-[1_1_300px]">
          <ProjectMeta meta={detail.meta} />
        </div>
      </section>

      {project.cardImage ? (
        <div className="mx-auto max-w-[1200px] px-gutter pb-[72px]">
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

      <section className="mx-auto flex max-w-[1200px] flex-wrap items-start gap-[72px] px-gutter pb-[64px]">
        <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-[48px]">
          <div className="flex flex-col gap-[16px]">
            <h2 className={SECTION_HEADING}>{sections.problem}</h2>
            <p className="text-lead leading-[1.65] text-prose">{detail.problem}</p>
          </div>

          <div className="flex flex-col gap-[16px]">
            <h2 className={SECTION_HEADING}>{sections.role}</h2>
            <p className="text-lead leading-[1.65] text-prose">{detail.role}</p>
          </div>

          {detail.keyPoint ? (
            <p className="border-t border-rule pt-[18px] font-display text-[24px] leading-[1.35] text-ink md:text-[28px]">
              {detail.keyPoint}
            </p>
          ) : null}

          <div className="flex flex-col gap-[22px]">
            <h2 className={SECTION_HEADING}>{sections.decisions}</h2>
            <ProductDecisions decisions={detail.decisions} />
          </div>

          <div className="flex flex-col gap-[16px]">
            <h2 className={SECTION_HEADING}>{sections.outcome}</h2>
            <p className="text-lead leading-[1.65] text-prose">{detail.outcome}</p>
          </div>
        </div>

        <aside className="flex min-w-0 flex-[1_1_260px] flex-col gap-[14px]">
          <h2 className={ASIDE_HEADING}>{sections.stack}</h2>
          {/* Le retrait suspendu rattache la 2e ligne d'une techno longue à la 1re. */}
          <ul className="text-body leading-[2] text-prose">
            {detail.stack.map((tool) => (
              <li key={tool} className="pl-[1.2em] -indent-[1.2em]">
                {tool}
              </li>
            ))}
          </ul>
          {detail.stackNote ? (
            <p className="text-meta leading-[1.6] text-subtle">{detail.stackNote}</p>
          ) : null}
        </aside>
      </section>

      {detail.media.length > 0 ? (
        <section className="mx-auto flex max-w-[1200px] flex-col gap-[22px] px-gutter pb-[72px]">
          <h2 className={ASIDE_HEADING}>{sections.gallery}</h2>
          <ProjectGallery media={detail.media} />
        </section>
      ) : null}

      <ContactCall />
      <ProjectNav next={next} />
    </main>
  )
}
