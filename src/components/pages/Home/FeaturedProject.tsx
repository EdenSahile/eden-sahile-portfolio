import Image from 'next/image'
import InlineLink from '@/components/ui/InlineLink'
import TagList from '@/components/ui/TagList'
import { HOME } from '@/data/home'
import type { Project } from '@/types/project'

type FeaturedProjectProps = {
  project: Project
}

export default function FeaturedProject({ project }: FeaturedProjectProps) {
  const demo = project.links.find((link) => link.label === HOME.featured.demoLabel)

  return (
    <section className="mx-auto flex max-w-[1200px] flex-col gap-[22px] px-[40px] pt-[72px] pb-[72px]">
      <div className="flex flex-wrap items-baseline justify-between gap-[24px]">
        <h2 className="text-label font-semibold tracking-[0.09em] text-subtle uppercase">
          {HOME.featured.heading}
        </h2>
        <InlineLink href={HOME.featured.allProjects.href} variant="accent">
          {HOME.featured.allProjects.label}
        </InlineLink>
      </div>

      <div className="flex flex-wrap items-start gap-[30px] border-t border-rule pt-[26px]">
        <div className="flex min-w-0 flex-[999_1_420px] flex-col gap-[11px]">
          <h3 className="font-display text-[32px] font-normal">{project.name}</h3>
          <p className="text-body leading-[1.6] text-muted">
            {project.featuredTagline ?? project.cardTagline}
          </p>
          <div className="flex flex-wrap gap-[18px] pt-[6px]">
            {demo ? (
              <InlineLink href={demo.url} variant="accent">
                {demo.label}
              </InlineLink>
            ) : null}
            <InlineLink href={`/projets/${project.slug}`} variant="muted">
              {HOME.featured.moreLabel}
            </InlineLink>
          </div>
        </div>
        <TagList tags={project.tags} />
      </div>

      {project.cardImage ? (
        <Image
          src={project.cardImage}
          alt={`${project.name}, aperçu de l'application`}
          width={1175}
          height={600}
          sizes="(min-width: 1200px) 1120px, 100vw"
          className="mt-[30px] w-full border border-rule object-cover"
        />
      ) : null}
    </section>
  )
}
