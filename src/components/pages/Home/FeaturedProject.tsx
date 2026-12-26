import Image from 'next/image'
import InlineLink from '@/components/ui/InlineLink'
import TagList from '@/components/ui/TagList'
import { HOME } from '@/data/home'
import type { Project } from '@/types/project'

type FeaturedProjectProps = {
  /** Le premier porte son image, les suivants sont rendus sans. */
  projects: readonly Project[]
}

export default function FeaturedProject({ projects }: FeaturedProjectProps) {
  return (
    <section className="mx-auto flex max-w-[1200px] flex-col gap-[26px] px-gutter pt-section pb-section md:pt-[64px] md:pb-[80px]">
      <div className="flex flex-wrap items-baseline justify-between gap-[20px] border-t border-rule pt-[20px]">
        <h2 className="text-label font-semibold tracking-[0.09em] text-subtle uppercase">
          {HOME.featured.heading}
        </h2>
        <InlineLink href={HOME.featured.allProjects.href} variant="accent">
          {HOME.featured.allProjects.label}
        </InlineLink>
      </div>

      {projects.map((project, index) => {
        const demo = project.links.find((link) => link.kind === 'demo')
        const withImage = index === 0

        return (
          <div key={project.slug} className="flex flex-col gap-[26px]">
            <div className="flex flex-wrap items-start gap-[30px] border-t border-rule pt-[26px]">
              <div className="flex min-w-0 flex-[999_1_420px] flex-col gap-[11px]">
                <h3 className="font-display text-[28px] font-normal md:text-[32px]">
                  {project.name}
                </h3>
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

            {withImage && project.cardImage ? (
              <Image
                src={project.cardImage}
                alt={`${project.name}, aperçu de l'application`}
                width={1175}
                height={600}
                sizes="(min-width: 1200px) 1120px, 100vw"
                className="w-full object-cover"
              />
            ) : null}
          </div>
        )
      })}
    </section>
  )
}
