import ProjectFilters from '@/components/pages/Projects/ProjectFilters'
import { PROJECT_LIST } from '@/data/projectList'
import { PROJECTS_SCREEN } from '@/data/projectsScreen'

export default function ProjectsPage() {
  return (
    <main className="flex-1">
      <section className="mx-auto flex max-w-[1200px] flex-col gap-[30px] px-[40px] pt-[72px] pb-[40px]">
        <h1 className="font-display text-[62px] leading-[1.02] font-normal tracking-[-0.04em]">
          {PROJECTS_SCREEN.heading}
        </h1>
        <ProjectFilters projects={PROJECT_LIST} />
      </section>
    </main>
  )
}
