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

export default function ProjectGallery({ media }: ProjectGalleryProps) {
  const images = media.filter((item) => item.kind === 'image')
  const videos = media.filter((item) => item.kind === 'video')

  return (
    <>
      {images.length > 0 ? (
        <div className="grid grid-cols-1 gap-[22px] md:grid-cols-2">
          {images.map((image, index) => {
            // Seule sur sa ligne, une capture la prend en entier, au format du bandeau.
            const isFullWidth = index === images.length - 1 && images.length % 2 === 1

            return (
              <Image
                key={image.src}
                src={image.src}
                alt={image.alt}
                width={1175}
                height={isFullWidth ? 661 : 881}
                sizes={isFullWidth ? FULL_WIDTH_SIZES : PAIR_SIZES}
                className={`w-full border border-rule object-cover object-left-top ${
                  isFullWidth ? 'aspect-16/9 md:col-span-2' : 'aspect-4/3'
                }`}
              />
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
