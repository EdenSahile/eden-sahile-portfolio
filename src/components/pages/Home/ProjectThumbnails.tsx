import Image from 'next/image'
import Link from 'next/link'
import type { Project } from '@/types/project'

type ProjectThumbnailsProps = {
  projects: readonly Project[]
}

/**
 * Bande volontairement rognée : le bas des vignettes est coupé. Le rognage vit sur
 * chaque lien et non sur la section, pour que la bordure suive le rectangle visible
 * au lieu d'être coupée avec l'image.
 */
export default function ProjectThumbnails({ projects }: ProjectThumbnailsProps) {
  // next/image rejette un src vide. Le prédicat écarte le cas au lieu de le repousser
  // sur l'appelant, qui pourrait changer d'ordre ou de filtre sans le savoir.
  const withImage = projects.filter(
    (project): project is Project & { cardImage: string } => project.cardImage !== undefined,
  )

  return (
    <section aria-label="Aperçu des projets" className="mx-auto mt-[23px] max-w-[1200px] px-[40px]">
      {/* 23 et non 22 : 1120 - 46 donne 358 px pile par colonne. Sur une valeur
          fractionnaire, le navigateur étale les bordures sur 2 pixels. */}
      <div className="grid grid-cols-3 gap-[23px]">
        {withImage.map((project) => (
          <Link
            key={project.slug}
            href={`/projets/${project.slug}`}
            className="group block h-[270px] overflow-hidden border-2 border-rule transition-colors hover:border-accent"
            aria-label={project.name}
          >
            <Image
              src={project.cardImage}
              alt={project.name}
              width={400}
              height={300}
              sizes="(min-width: 1200px) 372px, 33vw"
              className="block aspect-4/3 w-full object-cover object-left-top"
            />
          </Link>
        ))}
      </div>
    </section>
  )
}
