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
        <div className="grid grid-cols-2 gap-[22px]">
          {images.map((image) => (
            <Image
              key={image.src}
              src={image.src}
              alt={image.alt}
              width={560}
              height={420}
              sizes="(min-width: 1200px) 549px, 50vw"
              className="aspect-4/3 w-full border border-rule object-cover"
            />
          ))}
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
