import Image from 'next/image'
import Link from 'next/link'
import type { Project } from '@/types/project'

type ProjectThumbnailsProps = {
  projects: readonly Project[]
}

/**
 * 1,47 fois la largeur affichée : les captures sont en 1,96:1 et rognées en 4/3, donc
 * agrandies jusqu'à remplir la hauteur. Demander la largeur affichée les rendait floues.
 */
const THUMBNAIL_SIZES =
  '(min-width: 1200px) 526px, (min-width: 64rem) calc(49vw - 62px), calc(147vw - 118px)'

/**
 * Bande volontairement rognée : le bas des vignettes est coupé. Le rognage vit sur
 * chaque lien et non sur la section, pour que le cadre suive le rectangle visible.
 *
 * Le cadre tient en 2 traits d'un pixel. Le filet intérieur `border-rule` porte
 * l'état au repos : posé sur la capture, il s'y détache à 14,4:1. L'accent du survol
 * passe par un outline extérieur, qui repose sur le fond de la page et ne touche
 * jamais la capture. Le citron est une couleur claire : contre le blanc d'une capture
 * il tombe à 1,05:1 et disparaît, contre le fond il tient 14,7:1.
 *
 * L'outline sert aussi d'anneau de focus clavier : le déclarer ici écraserait sinon
 * celui du navigateur, et le lien deviendrait invisible à la tabulation.
 *
 * L'arrondi se pose sur le lien et nulle part ailleurs. Sur l'image il serait écrasé
 * par la règle `img { border-radius: 0 }` de globals.css, sans aucun message ; c'est
 * `overflow-hidden` qui lui coupe les coins. Le filet et l'outline suivent l'arrondi
 * du lien, ce qui évite le cadre carré autour d'une image arrondie.
 */
export default function ProjectThumbnails({ projects }: ProjectThumbnailsProps) {
  // next/image rejette un src vide. Le prédicat écarte le cas au lieu de le repousser
  // sur l'appelant, qui pourrait changer d'ordre ou de filtre sans le savoir.
  const withImage = projects.filter(
    (project): project is Project & { cardImage: string } => project.cardImage !== undefined,
  )

  return (
    <section aria-label="Aperçu des projets" className="mx-auto mt-[23px] max-w-[1200px] px-gutter">
      {/* 23 et non 22 : 1120 - 46 donne 358 px pile par colonne. Sur une valeur
          fractionnaire, le navigateur étale les bordures sur 2 pixels. */}
      <div className="grid grid-cols-1 gap-[23px] lg:grid-cols-3">
        {withImage.map((project) => (
          <Link
            key={project.slug}
            href={`/projets/${project.slug}`}
            className="group flex flex-col gap-[10px]"
            aria-label={project.name}
          >
            {/* Le cadre et son rognage descendent sur ce bloc : la légende, posée en dessous,
                reste hors du rectangle visible et de son arrondi. */}
            <div className="max-h-[270px] overflow-hidden rounded-[8px] border border-rule outline-1 outline-offset-2 outline-transparent transition-[outline-color] group-hover:outline-accent group-focus-visible:outline-accent">
              <Image
                src={project.cardImage}
                alt={project.name}
                width={400}
                height={300}
                sizes={THUMBNAIL_SIZES}
                className="block aspect-4/3 w-full object-cover object-left-top"
              />
            </div>
            {project.thumbnailCaption ? (
              <span className="text-meta leading-[1.5] text-muted">{project.thumbnailCaption}</span>
            ) : null}
          </Link>
        ))}
      </div>
    </section>
  )
}
