import Image from 'next/image'
import VideoDemo from '@/components/pages/ProjectDetail/VideoDemo'
import type { ProjectMedia } from '@/types/project'

type ProjectGalleryProps = {
  media: readonly ProjectMedia[]
}

export default function ProjectGallery({ media }: ProjectGalleryProps) {
  const images = media.filter((item) => item.kind === 'image')
  const videos = media.filter((item) => item.kind === 'video')

  return (
    <>
      {images.length > 0 ? (
        <div className="grid grid-cols-1 gap-[22px] md:grid-cols-2">
          {images.map((image, index) => {
            // Une capture seule sur sa ligne la prend en entier : en demi-colonne,
            // elle laisserait une cellule vide à côté d'elle.
            const isFullWidth = index === images.length - 1 && images.length % 2 === 1

            return (
              <Image
                key={image.src}
                src={image.src}
                alt={image.alt}
                width={1175}
                height={881}
                sizes={
                  isFullWidth
                    ? '(min-width: 1200px) 1120px, 100vw'
                    : '(min-width: 1200px) 549px, (min-width: 768px) 50vw, 100vw'
                }
                className={`aspect-4/3 w-full border border-rule object-cover ${
                  isFullWidth ? 'md:col-span-2' : ''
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
