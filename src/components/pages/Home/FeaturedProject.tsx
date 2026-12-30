import { ArrowRightIcon } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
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
      <div className="border-t border-rule pt-[20px]">
        <h2 className="text-label font-semibold tracking-[0.09em] text-subtle uppercase">
          {HOME.featured.heading}
        </h2>
      </div>

      {projects.map((project, index) => {
        const demo = project.links.find((link) => link.kind === 'demo')
        const withImage = index === 0

        return (
          <div key={project.slug} className="flex flex-col gap-[26px]">
            {/* Le filet du haut sépare déjà « Travaux récents » du bandeau : le premier
                projet n'en reprend pas un second, les suivants le gardent pour se détacher. */}
            <div
              className={`flex flex-wrap items-start gap-[30px] ${index === 0 ? '' : 'border-t border-rule pt-[26px]'}`}
            >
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

      {/* En bas et non à côté du titre : le lien attrape le lecteur qui vient de finir les
          2 projets, au lieu de l'inviter à partir avant de les avoir lus. */}
      <Link
        href={HOME.featured.allProjects.href}
        className="mt-[18px] inline-flex items-center gap-[8px] self-start border-b border-accent pb-[2px] text-body font-medium text-accent md:mt-0 md:self-end"
      >
        {HOME.featured.allProjects.label}
        <ArrowRightIcon className="size-4" aria-hidden="true" />
      </Link>
    </section>
  )
}
