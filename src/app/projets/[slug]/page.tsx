import { notFound } from 'next/navigation'
import ProjectDetailPage from '@/components/pages/ProjectDetail/ProjectDetailPage'
import { PROJECT_LIST } from '@/data/projectList'

export function generateStaticParams() {
  return PROJECT_LIST.map((project) => ({ slug: project.slug }))
}

export default async function Page({ params }: PageProps<'/projets/[slug]'>) {
  const { slug } = await params
  const index = PROJECT_LIST.findIndex((project) => project.slug === slug)
  if (index === -1) notFound()

  const project = PROJECT_LIST[index]
  // Le dernier projet renvoie au premier : la navigation ne se termine jamais sur une impasse.
  const next = PROJECT_LIST[(index + 1) % PROJECT_LIST.length]

  return <ProjectDetailPage project={project} next={next} />
}
