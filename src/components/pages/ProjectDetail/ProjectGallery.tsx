import Image from 'next/image'
import VideoDemo from '@/components/pages/ProjectDetail/VideoDemo'
import type { ProjectMedia } from '@/types/project'

type ProjectGalleryProps = {
  media: readonly ProjectMedia[]
}

/**
 * Une capture est en 1,96:1. Rognée, elle est agrandie jusqu'à remplir la hauteur : 1,47 fois
 * la largeur affichée en 4/3, 1,10 fois en 16/9. Demander la largeur affichée la rend floue.
 */
const PAIR_SIZES =
  '(min-width: 1200px) 807px, (min-width: 768px) calc(73.5vw - 75px), calc(147vw - 118px)'
const FULL_WIDTH_SIZES = '(min-width: 1200px) 1235px, calc(110vw - 88px)'
// Les 700 px sont écrits en toutes lettres : Tailwind ne lit que le texte source, une classe
// construite à l'exécution ne serait jamais générée.
const UNCROPPED_WIDTH = 'max-w-[700px]'
const UNCROPPED_SIZES = '(min-width: 768px) 700px, calc(100vw - 80px)'

export default function ProjectGallery({ media }: ProjectGalleryProps) {
  const images = media.filter((item) => item.kind === 'image')
  const videos = media.filter((item) => item.kind === 'video')
  const croppedImages = images.filter((image) => !image.isUncropped)
  const lastCroppedAlone =
    croppedImages.length % 2 === 1 ? croppedImages[croppedImages.length - 1] : null

  return (
    <>
      {images.length > 0 ? (
        <div className="grid grid-cols-1 gap-[22px] md:grid-cols-2">
          {images.map((image) => {
            // Seule sur sa ligne, une capture la prend en entier, au format du bandeau.
            const spansRow = image.isUncropped === true || image === lastCroppedAlone
            const shape = image.isUncropped
              ? `h-auto ${UNCROPPED_WIDTH}`
              : `object-cover object-left-top ${spansRow ? 'aspect-16/9' : 'aspect-4/3'}`
            const sizes = image.isUncropped
              ? UNCROPPED_SIZES
              : spansRow
                ? FULL_WIDTH_SIZES
                : PAIR_SIZES

            return (
              <figure
                key={image.src}
                className={`m-0 flex flex-col gap-[10px] ${spansRow ? 'md:col-span-2' : ''}`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={image.width ?? 1175}
                  height={image.height ?? (spansRow ? 661 : 881)}
                  sizes={sizes}
                  className={`w-full border border-rule ${shape}`}
                />
                {image.caption ? (
                  <figcaption className="text-meta leading-[1.6] text-subtle">
                    {image.caption}
                  </figcaption>
                ) : null}
              </figure>
            )
          })}
        </div>
      ) : null}

      {videos.map((video) => (
        <VideoDemo
          key={video.videoId}
          videoId={video.videoId}
          poster={video.poster}
          title={video.title}
        />
      ))}
    </>
  )
}
