import Image from 'next/image'
import Link from 'next/link'
import type { Project } from '@/types/project'

type ProjectThumbnailsProps = {
  projects: readonly Project[]
}

/** Bande volontairement rognée à 270 px de haut : le bas des vignettes est coupé. */
export default function ProjectThumbnails({ projects }: ProjectThumbnailsProps) {
  return (
    <section
      aria-label="Aperçu des projets"
      className="mx-auto mt-[23px] h-[270px] max-w-[1200px] overflow-hidden px-[40px]"
    >
      <div className="grid grid-cols-3 gap-[22px]">
        {projects.map((project) => (
          <Link
            key={project.slug}
            href={`/projets/${project.slug}`}
            className="group block"
            aria-label={project.name}
          >
            <Image
              src={project.cardImage ?? ''}
              alt={project.name}
              width={400}
              height={300}
              sizes="(min-width: 1200px) 372px, 33vw"
              className="block aspect-4/3 w-full border border-rule object-cover object-left-top transition-colors group-hover:border-accent"
            />
          </Link>
        ))}
      </div>
    </section>
  )
}
